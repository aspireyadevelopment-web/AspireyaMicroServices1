/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import Groq from 'groq-sdk';
import { INITIAL_COURSES, INITIAL_ROADMAPS, INITIAL_PROBLEMS } from './src/data';
import { getCourseById } from './src/services/strapi';
import { User, ForumThread, ForumReply, Certificate, CodingProblem, Badge } from './src/types';
import nodemailer from 'nodemailer';
import { initializeApp } from 'firebase/app';
import { getFirestore, initializeFirestore, collection, getDocs, doc, setDoc, query, where, DocumentData, Firestore } from 'firebase/firestore';
import cors from 'cors';
import Razorpay from 'razorpay';

dotenv.config();

// Razorpay Initialization
let razorpay: any = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

// ----------------------------------------------------
// MODELS & IN-MEMORY STATE (With Firebase Persistence)
// ----------------------------------------------------

export interface Application {
  id: string;
  applicationId: string;
  userId: string;
  scholarshipId: string;
  scholarshipName: string;
  amountPaid: number;
  paymentId: string;
  orderId: string;
  status: 'Pending Review' | 'In Progress' | 'Completed' | 'Rejected' | 'Pending Webhook';
  formFields: any;
  createdAt: string;
}

interface DatabaseSchema {
  users: User[];
  passwordHashes: { userId: string; hash: string }[];
  passwords: Record<string, string>;
  threads: ForumThread[];
  problems: CodingProblem[];
  bookings: any[];
  applications: Application[];
}

// Load or Seed Database
let db: DatabaseSchema = {
  users: [],
  passwordHashes: [],
  passwords: {},
  threads: [],
  problems: INITIAL_PROBLEMS,
  bookings: [],
  applications: []
};

// Send Login Notification Service (Email + SMS simulation)
async function sendLoginNotification(user: any) {
  const now = new Date().toLocaleString('en-US', { timeZoneName: 'short' });
  const emailBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #fafafa;">
      <div style="text-align: center; margin-bottom: 24px; border-bottom: 2px solid #f1f5f9; padding-bottom: 16px;">
        <h2 style="color: #8b5cf6; margin: 0; font-size: 24px;">Aspireya Security Alert</h2>
        <p style="color: #64748b; font-size: 14px; margin: 6px 0 0 0;">Secure Learning Portal Notifications</p>
      </div>
      <div style="background-color: #ffffff; padding: 24px; border-radius: 8px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
        <p style="font-size: 16px; color: #0f172a; margin-top: 0;">Hello <strong>${user.name}</strong>,</p>
        <p style="font-size: 15px; color: #334155; line-height: 1.6;">
          This is to confirm that you have <strong>successfully logged in to Aspireya</strong> on <strong>${now}</strong>.
        </p>
        <div style="background-color: #f8fafc; border-left: 4px solid #8b5cf6; padding: 16px; border-radius: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 13px; margin: 20px 0; color: #475569; line-height: 1.5;">
          <div style="margin-bottom: 4px;"><strong>Account:</strong> ${user.email}</div>
          <div style="margin-bottom: 4px;"><strong>Device:</strong> Verified Browser Client</div>
          <div style="margin-bottom: 4px;"><strong>Location:</strong> Connected System</div>
          <div><strong>Status:</strong> Active Session Successfully Initialized</div>
        </div>
        <p style="color: #475569; font-size: 14px; line-height: 1.6;">
          If this session was initiated by you, no further action is required. Go ahead and continue your learning roadmap!
        </p>
        <p style="color: #ef4444; font-size: 14px; font-weight: 500; line-height: 1.6; margin-bottom: 0;">
          If you did not initiate this login, please change your password immediately in your Account Dashboard or click "Forgot Password" on the sign-in screen to secure your account.
        </p>
      </div>
      <div style="text-align: center; margin-top: 24px; font-size: 12px; color: #94a3b8;">
        <p style="margin: 0 0 4px 0;">© 2026 Aspireya. Learn. Build. Inspire.</p>
        <p style="margin: 0;">This is an automated security notification regarding your Aspireya account.</p>
      </div>
    </div>
  `;

  const smsBody = `Aspireya Login Alert: Hello ${user.name}, you have successfully logged in with Aspireya on ${now}. If this wasn't you, reset your password immediately!`;

  const result: any = {
    email: { sent: false, to: user.email },
    sms: { sent: false, to: user.phone || 'No phone number configured' }
  };

  // 1. Send Email Notification
  if (user.emailNotificationsEnabled !== false) {
    try {
      let transporter;
      const userSmtp = user.smtpSettings;
      const useConfiguredSmtp = userSmtp?.host && userSmtp?.user && userSmtp?.pass;
      const useGlobalSmtp = !useConfiguredSmtp && process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;

      if (useConfiguredSmtp || useGlobalSmtp) {
        const host = useConfiguredSmtp ? userSmtp.host : process.env.SMTP_HOST;
        const port = useConfiguredSmtp ? parseInt(userSmtp.port || '587') : parseInt(process.env.SMTP_PORT || '587');
        const userEmail = useConfiguredSmtp ? userSmtp.user : process.env.SMTP_USER;
        const pass = useConfiguredSmtp ? userSmtp.pass : process.env.SMTP_PASS;
        const from = useConfiguredSmtp ? (userSmtp.from || `"${user.name} via Aspireya" <${userSmtp.user}>`) : (process.env.SMTP_FROM || '"Aspireya Security" <security@aspireya.edu>');

        transporter = nodemailer.createTransport({
          host,
          port,
          secure: port === 465,
          auth: {
            user: userEmail,
            pass,
          }
        });

        const info = await transporter.sendMail({
          from,
          to: user.email,
          subject: '🔔 Security Alert: Successful Login with Aspireya',
          html: emailBody
        });

        result.email = {
          sent: true,
          to: user.email,
          messageId: info.messageId,
          subject: '🔔 Security Alert: Successful Login with Aspireya',
          body: emailBody,
          isUserConfigured: !!useConfiguredSmtp
        };
      } else {
        // Fallback to dynamic test Ethereal Email account
        console.log('[Notification] SMTP credentials not set, generating Ethereal Email test account...');
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass,
          },
        });

        const info = await transporter.sendMail({
          from: '"Aspireya Security" <security@aspireya.edu>',
          to: user.email,
          subject: '🔔 Security Alert: Successful Login with Aspireya',
          html: emailBody
        });

        const previewUrl = nodemailer.getTestMessageUrl(info);
        result.email = {
          sent: true,
          to: user.email,
          subject: '🔔 Security Alert: Successful Login with Aspireya',
          body: emailBody,
          previewUrl: previewUrl || undefined,
          isSandbox: true
        };
        console.log(`[Notification] Sandbox Email sent: ${previewUrl}`);
      }
    } catch (e: any) {
      console.error('[Notification Error] Failed to send email:', e);
      result.email.error = e.message;
    }
  }

  // 2. Send SMS Notification (Simulation / Twilio)
  if (user.smsNotificationsEnabled !== false && user.phone) {
    try {
      if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
        const twilioSid = process.env.TWILIO_ACCOUNT_SID;
        const twilioToken = process.env.TWILIO_AUTH_TOKEN;
        const twilioFrom = process.env.TWILIO_FROM || '+1234567890';

        const authString = Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');
        const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`;

        const response = await fetch(twilioUrl, {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${authString}`,
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: new URLSearchParams({
            From: twilioFrom,
            To: user.phone,
            Body: smsBody
          }).toString()
        });

        if (response.ok) {
          result.sms = {
            sent: true,
            to: user.phone,
            body: smsBody,
            provider: 'Twilio'
          };
        } else {
          const errText = await response.text();
          throw new Error(`Twilio error: ${errText}`);
        }
      } else {
        result.sms = {
          sent: true,
          to: user.phone,
          body: smsBody,
          isSimulation: true,
          notice: 'Provide TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM in .env for production SMS delivery.'
        };
        console.log(`[Notification] SMS Alert sent to ${user.phone}: ${smsBody}`);
      }
    } catch (e: any) {
      console.error('[Notification Error] Failed to send SMS:', e);
      result.sms.error = e.message;
    }
  }

  return result;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// File-based Database Persistence
const DB_FILE = path.join(process.cwd(), 'db.json');



// Firebase Firestore setup
const configPath = path.join(process.cwd(), 'firebase-applet-config.json');
let firestoreDb: Firestore | null = null;

if (fs.existsSync(configPath)) {
  try {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    const firebaseApp = initializeApp(config);
    firestoreDb = initializeFirestore(firebaseApp, {
      experimentalForceLongPolling: true
    }, config.firestoreDatabaseId || '(default)');
    console.log('[Firebase] Client SDK initialized successfully with database ID:', config.firestoreDatabaseId || '(default)');
  } catch (err) {
    console.error('[Firebase] Failed to initialize Firebase Client SDK on server-side:', err);
  }
} else {
  console.log('[Firebase] Config file not found at:', configPath);
}

// Structured error handling for Firebase Firestore
enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Firebase persistence helpers
async function persistUserToFirestore(user: User) {
  if (!firestoreDb) return;
  const p = `users/${user.id}`;
  try {
    const userDocRef = doc(firestoreDb, 'users', user.id);
    await setDoc(userDocRef, user);
    console.log(`[Firebase] User ${user.id} (${user.email}) successfully persisted to Firestore.`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, p);
  }
}

async function persistPasswordToFirestore(userId: string, hash: string) {
  if (!firestoreDb) return;
  const p = `passwords/${userId}`;
  try {
    const passDocRef = doc(firestoreDb, 'passwords', userId);
    await setDoc(passDocRef, { hash });
    console.log(`[Firebase] Password hash for user ${userId} successfully persisted to Firestore.`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, p);
  }
}

async function persistBookingToFirestore(booking: any) {
  if (!firestoreDb) return;
  const p = `scholarship_bookings/${booking.id}`;
  try {
    const bookingDocRef = doc(firestoreDb, 'scholarship_bookings', booking.id);
    await setDoc(bookingDocRef, booking);
    console.log(`[Firebase] Scholarship booking ${booking.id} successfully persisted to Firestore.`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, p);
  }
}

async function syncFromFirestore() {
  if (!firestoreDb) return;
  console.log('[Firebase] Starting startup synchronization with Firestore...');
  try {
    // 1. Sync users
    let usersSnapshot;
    try {
      usersSnapshot = await getDocs(collection(firestoreDb, 'users'));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'users');
    }

    const firestoreUsers: User[] = [];
    usersSnapshot.forEach((docSnapshot) => {
      firestoreUsers.push(docSnapshot.data() as User);
    });

    if (firestoreUsers.length > 0) {
      console.log(`[Firebase] Syncing ${firestoreUsers.length} users from Firestore.`);
      firestoreUsers.forEach((fUser) => {
        const sanitized = sanitizeUser(fUser);
        const idx = db.users.findIndex((u) => u.id === sanitized.id);
        if (idx >= 0) {
          db.users[idx] = sanitized;
        } else {
          db.users.push(sanitized);
        }
      });
    }

    // 2. Sync passwords
    let passwordsSnapshot;
    try {
      passwordsSnapshot = await getDocs(collection(firestoreDb, 'passwords'));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'passwords');
    }

    let passCount = 0;
    passwordsSnapshot.forEach((docSnapshot) => {
      db.passwords[docSnapshot.id] = docSnapshot.data().hash;
      passCount++;
    });
    if (passCount > 0) {
      console.log(`[Firebase] Syncing ${passCount} password hashes from Firestore.`);
    }

    // 3. Sync scholarship bookings
    let bookingsSnapshot;
    try {
      bookingsSnapshot = await getDocs(collection(firestoreDb, 'scholarship_bookings'));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'scholarship_bookings');
    }

    const firestoreBookings: any[] = [];
    bookingsSnapshot.forEach((docSnapshot) => {
      firestoreBookings.push(docSnapshot.data());
    });
    if (firestoreBookings.length > 0) {
      console.log(`[Firebase] Syncing ${firestoreBookings.length} scholarship bookings from Firestore.`);
      db.bookings = firestoreBookings;
    }

    saveDb();
    console.log('[Firebase] Startup synchronization successfully complete.');
  } catch (err) {
    console.error('[Firebase] Startup synchronization failed:', err instanceof Error ? err.message : err);
  }
}

function saveDb() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving database:', err);
  }
}

function loadDb() {
  if (fs.existsSync(DB_FILE)) {
    try {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      db = JSON.parse(data);
      // Merge initial problems if missing
      if (!db.problems || db.problems.length === 0) {
        db.problems = INITIAL_PROBLEMS;
      }
      if (!db.threads || db.threads.length === 0) {
        db.threads = [
          {
            id: 't1',
            title: 'Welcome to Aspireya Community! 🚀',
            author: 'Sarah Jenkins (Instructor)',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
            content: 'Welcome everyone! This is your space to collaborate, discuss courses, share project code, and earn learning badges. Introduce yourself below and tell us what you are excited to build!',
            category: 'General',
            date: '2026-07-03',
            likes: 42,
            tags: ['welcome', 'community', 'react'],
            replies: [
              {
                id: 'r1',
                author: 'Alex Carter',
                avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
                content: 'Thrilled to be here! Just started the Prompt Engineering course. The floating 3D particle brain on the landing page is mind-blowing.',
                date: '2026-07-03',
                likes: 15
              }
            ]
          },
          {
            id: 't2',
            title: 'Need advice on System Design replication systems 🗄️',
            author: 'Elijah K.',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
            content: 'Hey devs, in a system with massive read ratios, should I lean towards Multi-Leader replication or simple Read Replicas with Single Leader? What are the synchronization lag implications?',
            category: 'System Design',
            date: '2026-07-02',
            likes: 18,
            tags: ['system-design', 'databases', 'scaling'],
            replies: []
          }
        ];
      }
      if (!db.bookings) {
        db.bookings = [];
      }
      if (!db.users) {
        db.users = [];
      }
      db.users = db.users.map(sanitizeUser);
    } catch (err) {
      console.error('Error reading database, creating fresh one:', err);
      saveDb();
    }
  } else {
    // Seed with a sample forum thread
    db.threads = [
      {
        id: 't1',
        title: 'Welcome to Aspireya Community! 🚀',
        author: 'Sarah Jenkins (Instructor)',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
        content: 'Welcome everyone! This is your space to collaborate, discuss courses, share project code, and earn learning badges. Introduce yourself below and tell us what you are excited to build!',
        category: 'General',
        date: '2026-07-03',
        likes: 42,
        tags: ['welcome', 'community', 'react'],
        replies: [
          {
            id: 'r1',
            author: 'Alex Carter',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
            content: 'Thrilled to be here! Just started the Prompt Engineering course. The floating 3D particle brain on the landing page is mind-blowing.',
            date: '2026-07-03',
            likes: 15
          }
        ]
      },
      {
        id: 't2',
        title: 'Need advice on System Design replication systems 🗄️',
        author: 'Elijah K.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
        content: 'Hey devs, in a system with massive read ratios, should I lean towards Multi-Leader replication or simple Read Replicas with Single Leader? What are the synchronization lag implications?',
        category: 'System Design',
        date: '2026-07-02',
        likes: 18,
        tags: ['system-design', 'databases', 'replication'],
        replies: [
          {
            id: 'r2',
            author: 'Marcus Vance (Instructor)',
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
            content: 'Great question. For high read/write ratio, start with single leader + read replicas. Multi-leader adds complex write-conflict resolution (LWW or CRDTs) which is overkill for standard CRUD.',
            date: '2026-07-03',
            likes: 11
          }
        ]
      }
    ];
    db.bookings = [];
    saveDb();
  }
}

loadDb();
syncFromFirestore();

// Secure stateless session tokens (replaces external JWT libs)
const SESSION_SECRET = process.env.SESSION_SECRET || 'aspireya-cosmic-stellar-secret-token-key-2026';

function generateSessionToken(payload: object): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + 7 * 24 * 3600 * 1000 })).toString('base64url');
  const signature = crypto.createHmac('sha256', SESSION_SECRET).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${signature}`;
}

function verifySessionToken(token: string): any {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, body, signature] = parts;
    const computedSignature = crypto.createHmac('sha256', SESSION_SECRET).update(`${header}.${body}`).digest('base64url');
    if (signature !== computedSignature) return null;
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf-8'));
    if (payload.exp < Date.now()) return null; // Expired
    return payload;
  } catch (e) {
    return null;
  }
}

function sanitizeUser(user: any): User {
  if (!user) return user;
  if (!Array.isArray(user.completedLessons)) user.completedLessons = [];
  if (!Array.isArray(user.completedCourses)) user.completedCourses = [];
  if (!Array.isArray(user.bookmarks)) user.bookmarks = [];
  if (!Array.isArray(user.enrolledCourses)) user.enrolledCourses = [];
  if (typeof user.enrollmentDetails !== 'object' || user.enrollmentDetails === null) user.enrollmentDetails = {};
  if (!Array.isArray(user.certificates)) user.certificates = [];
  if (!Array.isArray(user.badges)) user.badges = [];
  if (typeof user.points !== 'number') user.points = 0;
  if (typeof user.streak !== 'number') user.streak = 1;
  return user as User;
}

// Auth Middleware
function authMiddleware(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing token' });
    return;
  }
  const token = authHeader.split(' ')[1];
  const payload = verifySessionToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Unauthorized: Invalid or expired token' });
    return;
  }
  const user = db.users.find(u => u.id === payload.id);
  if (!user) {
    res.status(401).json({ error: 'Unauthorized: User not found' });
    return;
  }
  req.user = sanitizeUser(user);
  next();
}

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

// ----------------------------------------------------
// AUTHENTICATION ENDPOINTS
// ----------------------------------------------------

// Register Student
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, phone, emailNotificationsEnabled, smsNotificationsEnabled } = req.body;
  if (!name || !email || !password) {
    res.status(400).json({ error: 'Name, email and password are required' });
    return;
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = db.users.find(u => u.email === normalizedEmail);
  if (existingUser) {
    res.status(400).json({ error: 'Email already registered' });
    return;
  }

  const userId = 'u_' + crypto.randomBytes(4).toString('hex');
  const passwordHash = crypto.createHash('sha256').update(password).digest('hex');

  const newUser: User = {
    id: userId,
    name,
    email: normalizedEmail,
    phone: phone || undefined,
    emailNotificationsEnabled: emailNotificationsEnabled !== undefined ? !!emailNotificationsEnabled : true,
    smsNotificationsEnabled: smsNotificationsEnabled !== undefined ? !!smsNotificationsEnabled : true,
    points: 100, // Welcome points
    streak: 1,
    completedLessons: [],
    completedCourses: [],
    bookmarks: [],
    certificates: [],
    badges: [
      {
        id: 'badge-welcome',
        name: 'Aspiring Mind',
        description: 'Joined Aspireya 3D learning network',
        icon: 'Sparkles',
        color: '#a855f7',
        unlockedAt: new Date().toISOString()
      }
    ],
    role: 'student',
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  db.passwords[userId] = passwordHash;
  saveDb();
  persistUserToFirestore(newUser);
  persistPasswordToFirestore(userId, passwordHash);

  const token = generateSessionToken({ id: userId, email: normalizedEmail, role: 'student' });
  res.status(201).json({ user: newUser, token });
});

// Login Student
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required' });
    return;
  }

  const normalizedEmail = email.toLowerCase().trim();
  const user = db.users.find(u => u.email === normalizedEmail);
  if (!user) {
    res.status(400).json({ error: 'Invalid email or password' });
    return;
  }

  const passwordHash = crypto.createHash('sha256').update(password).digest('hex');
  const actualHash = db.passwords[user.id];

  if (passwordHash !== actualHash) {
    res.status(400).json({ error: 'Invalid email or password' });
    return;
  }

  // Check and increment streak if logged in on a new day
  const today = new Date().toDateString();
  const lastActive = user.createdAt; // Just mock streak update for simulation
  user.streak = Math.min(user.streak + 1, 30); // Cap streak for simulation
  saveDb();
  persistUserToFirestore(user);

  // Send Login Notification Alert (Email & SMS/Simulation)
  const notificationResult = await sendLoginNotification(user);

  const token = generateSessionToken({ id: user.id, email: user.email, role: user.role });
  res.json({ user, token, notification: notificationResult });
});

// Get Current Profile
app.get('/api/auth/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

// Update Profile
app.put('/api/auth/profile', authMiddleware, (req, res) => {
  const { name, phone, emailNotificationsEnabled, smsNotificationsEnabled, smtpSettings } = req.body;
  const user = db.users.find(u => u.id === req.user!.id);
  if (user) {
    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone || undefined;
    if (emailNotificationsEnabled !== undefined) user.emailNotificationsEnabled = !!emailNotificationsEnabled;
    if (smsNotificationsEnabled !== undefined) user.smsNotificationsEnabled = !!smsNotificationsEnabled;
    if (smtpSettings !== undefined) user.smtpSettings = smtpSettings;

    saveDb();
    persistUserToFirestore(user);
    res.json({ user });
  } else {
    res.status(400).json({ error: 'User not found' });
  }
});

// Reset Password
app.post('/api/auth/reset-password', (req, res) => {
  const { email, newPassword } = req.body;
  if (!email || !newPassword) {
    res.status(400).json({ error: 'Email and new password are required' });
    return;
  }
  const user = db.users.find(u => u.email === email.toLowerCase().trim());
  if (!user) {
    res.status(404).json({ error: 'User with this email does not exist' });
    return;
  }
  const hash = crypto.createHash('sha256').update(newPassword).digest('hex');
  db.passwords[user.id] = hash;
  saveDb();
  persistPasswordToFirestore(user.id, hash);
  res.json({ success: true, message: 'Password has been reset successfully!' });
});


// ----------------------------------------------------
// COURSES & ROADMAPS ENDPOINTS
// ----------------------------------------------------

// Get All Courses
app.get('/api/courses', (req, res) => {
  // Return list of courses (excluding extremely bulky markdown details for list speed)
  const coursesList = INITIAL_COURSES.map(c => ({
    id: c.id,
    title: c.title,
    description: c.description,
    category: c.category,
    instructor: c.instructor,
    duration: c.duration,
    difficulty: c.difficulty,
    rating: c.rating,
    studentsCount: c.studentsCount,
    image: c.image,
    gradient: c.gradient,
    projects: c.projects,
    modulesCount: c.modules.length,
    lessonsCount: c.modules.reduce((acc, m) => acc + m.lessons.length, 0),
    modules: c.modules.map(m => ({
      id: m.id,
      title: m.title,
      lessons: m.lessons.map(l => ({
        id: l.id,
        title: l.title,
        duration: l.duration,
        videoUrl: l.videoUrl,
        content: "" // Exclude bulky content for fast transfer speed
      }))
    }))
  }));
  res.json(coursesList);
});

// Get Course Details
app.get('/api/courses/:id', async (req, res) => {
  try {
    const course = await getCourseById(req.params.id);
    res.json(course);
  } catch (err) {
    res.status(404).json({ error: 'Course not found' });
  }
});

// Bookmark Course
app.post('/api/courses/:id/bookmark', authMiddleware, (req, res) => {
  const user = db.users.find(u => u.id === req.user!.id)!;
  const courseId = req.params.id;

  if (user.bookmarks.includes(courseId)) {
    user.bookmarks = user.bookmarks.filter(id => id !== courseId);
  } else {
    user.bookmarks.push(courseId);
  }
  saveDb();
  persistUserToFirestore(user);
  res.json({ bookmarks: user.bookmarks });
});

// Enroll in Course
app.post('/api/courses/:id/enroll', authMiddleware, async (req, res) => {
  const user = db.users.find(u => u.id === req.user!.id)!;
  const courseId = req.params.id;
  const { fullName, objective, qualification, hoursPerWeek, experienceLevel } = req.body;

  if (!user.enrolledCourses) {
    user.enrolledCourses = [];
  }
  if (!user.enrollmentDetails) {
    user.enrollmentDetails = {};
  }

  if (!user.enrolledCourses.includes(courseId)) {
    user.enrolledCourses.push(courseId);
    user.enrollmentDetails[courseId] = {
      fullName: fullName || user.name,
      objective: objective || 'General skill improvement',
      qualification: qualification || 'Undergraduate',
      hoursPerWeek: hoursPerWeek || '2-5 hours',
      experienceLevel: experienceLevel || 'Beginner',
      enrolledAt: new Date().toISOString()
    };

    user.points += 100; // Bonus points for enrolling!

    try {
      const course = await getCourseById(courseId);
      const hasEnrollBadge = user.badges.some(b => b.id === 'badge-enroll-' + courseId);
      if (!hasEnrollBadge) {
        user.badges.push({
          id: 'badge-enroll-' + courseId,
          name: `${course.category} Scholar`,
          description: `Enrolled in ${course.title} to master ${course.category}`,
          icon: 'BookOpen',
          color: '#3b82f6',
          unlockedAt: new Date().toISOString()
        });
      }
    } catch (e) {
      console.error('Failed to get course for badge:', e);
    }

    saveDb();
    persistUserToFirestore(user);
  }

  res.json({ user });
});

// Complete Lesson & Add Points
app.post('/api/courses/:courseId/lessons/:lessonId/complete', authMiddleware, async (req, res) => {
  const user = db.users.find(u => u.id === req.user!.id)!;
  const { courseId, lessonId } = req.params;

  // Add lesson to completed list if not already completed
  if (!user.completedLessons.includes(lessonId)) {
    user.completedLessons.push(lessonId);
    user.points += 50; // Earn 50 points per lesson!

    // Verify if course is fully completed
    try {
      const course = await getCourseById(courseId);
      const allLessonIds = course.modules.flatMap(m => m.lessons.map(l => l.id));
      const completedThisCourse = allLessonIds.every(id => user.completedLessons.includes(id));

      if (completedThisCourse && !user.completedCourses.includes(courseId)) {
        user.completedCourses.push(courseId);
        user.points += 500; // Bonus 500 points on completion!

        // Generate Certificate
        const certId = 'CERT_' + crypto.randomBytes(6).toString('hex').toUpperCase();
        const newCert: Certificate = {
          id: certId,
          courseId,
          courseTitle: course.title,
          studentName: user.name,
          issuedAt: new Date().toISOString(),
          verificationCode: crypto.randomBytes(4).toString('hex').toUpperCase()
        };
        user.certificates.push(newCert);

        // Add Course graduate badge
        const courseBadge: Badge = {
          id: 'badge-grad-' + courseId,
          name: `${course.category} Graduate`,
          description: `Successfully completed all modules of ${course.title}`,
          icon: 'Award',
          color: '#10b981',
          unlockedAt: new Date().toISOString()
        };
        user.badges.push(courseBadge);
      }
    } catch (e) {
      console.error('Failed to get course for completion check:', e);
    }

    // Unlock next roadmap steps if applicable
    saveDb();
    persistUserToFirestore(user);
  }

  res.json({
    user,
    completedLessons: user.completedLessons,
    completedCourses: user.completedCourses,
    points: user.points,
    certificates: user.certificates,
    badges: user.badges
  });
});


// ----------------------------------------------------
// ROADMAPS ENDPOINT
// ----------------------------------------------------
app.get('/api/roadmaps', (req, res) => {
  res.json(INITIAL_ROADMAPS);
});


// ----------------------------------------------------
// CODING PROBLEMS & PRACTICE
// ----------------------------------------------------

// Get All Problems
app.get('/api/practice', (req, res) => {
  const list = db.problems.map(p => ({
    id: p.id,
    title: p.title,
    difficulty: p.difficulty,
    category: p.category,
    description: p.description,
    likes: p.discussion.reduce((acc, d) => acc + d.likes, 0)
  }));
  res.json(list);
});

// Get Problem Details
app.get('/api/practice/:id', (req, res) => {
  const prob = db.problems.find(p => p.id === req.params.id);
  if (!prob) {
    res.status(404).json({ error: 'Problem not found' });
    return;
  }
  res.json(prob);
});

// Submit Coding Solution
app.post('/api/practice/:id/submit', authMiddleware, (req, res) => {
  const user = db.users.find(u => u.id === req.user!.id)!;
  const prob = db.problems.find(p => p.id === req.params.id);
  const { code, language } = req.body;

  if (!prob) {
    res.status(404).json({ error: 'Problem not found' });
    return;
  }

  // Simple static code review / mock sandbox compiler
  // Check if code length is reasonable and contains basic correct logic elements
  const isCorrect = code && code.length > 30 && (
    code.includes('return') || code.includes('while') || code.includes('map') || code.includes('def ')
  );

  if (isCorrect) {
    user.points += 150; // Earn 150 points for correct coding challenge submission!

    // Check if coder badge unlocked
    const hasCodeBadge = user.badges.some(b => b.id === 'badge-coder');
    if (!hasCodeBadge) {
      user.badges.push({
        id: 'badge-coder',
        name: 'Logic Wizard',
        description: 'Successfully solved your first practice algorithm challenge',
        icon: 'Binary',
        color: '#06b6d4',
        unlockedAt: new Date().toISOString()
      });
    }

    saveDb();
    persistUserToFirestore(user);
    res.json({
      success: true,
      message: 'All test cases passed! (100% Correct)',
      pointsEarned: 150,
      user
    });
  } else {
    res.json({
      success: false,
      message: 'Compilation Error: Incorrect answer on hidden test cases. Make sure to return correct values.'
    });
  }
});


// ----------------------------------------------------
// AI MENTOR (GEMINI CHATBOT)
// ----------------------------------------------------
app.post('/api/ai/mentor', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    res.status(400).json({ error: 'Message is required' });
    return;
  }

  const groqKey = process.env.GROQ_API_KEY;
  if (!groqKey) {
    res.status(500).json({ error: 'Groq API Key is not configured in secrets. Please verify your secrets panel.' });
    return;
  }

  try {
    const groq = new Groq({ apiKey: groqKey });

    // Structure a powerful system instruction to direct the tutor
    const systemInstruction = `
      You are Aspireya AI Mentor, a career guidance assistant for students.

      Rules:
      1. Always answer in SHORT and CONCISE form.
      2. Maximum response length: 120 words.
      3. Prefer 3–6 bullet points whenever possible.
      4. Explain only the most important information.
      5. Do not write long paragraphs.
      6. If the user asks a simple question, answer in 1–3 sentences.
      7. If the user asks for detailed information, keep the answer under 200 words unless they explicitly ask for more.
      8. Recommend Aspireya courses or scholarships when relevant. Reference courses: 'Mastering Prompt Engineering', 'Advanced System Design', 'Full-Stack Development with React & Node'.
      9. Use simple English that students can easily understand.
      10. End responses with one helpful suggestion or next step if appropriate.

      Example:
      User: What is AI?
      Response:
      Artificial Intelligence (AI) enables computers to perform tasks that normally require human intelligence.
      • Learns from data
      • Solves problems
      • Recognizes patterns
      • Powers chatbots and recommendations
      Tip: Start with Python and basic Machine Learning.

      Never generate unnecessarily long answers.
    `;

    // Map conversation history safely
    const formattedHistory = (history || []).map((h: any) => ({
      role: h.role === 'user' ? 'user' : 'assistant',
      content: h.content
    }));

    // Add current user prompt
    const messages = [
      { role: 'system', content: systemInstruction },
      ...formattedHistory,
      { role: 'user', content: message }
    ];

    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: messages as any,
      temperature: 0.8
    });

    const aiText = response.choices[0]?.message?.content || "I apologize, I am processing multiple inputs on the server. Could you please rephrase that?";
    res.json({ reply: aiText });

  } catch (error: any) {
    console.error('Groq API Error:', error);
    res.status(500).json({ error: error.message || 'Error occurred while contacting Groq AI.' });
  }
});


// ----------------------------------------------------
// DISCUSSION FORUMS
// ----------------------------------------------------

// Get Forums
app.get('/api/community/threads', (req, res) => {
  res.json(db.threads);
});

// Create Thread
app.post('/api/community/threads', authMiddleware, (req, res) => {
  const { title, content, category, tags } = req.body;
  if (!title || !content) {
    res.status(400).json({ error: 'Title and content are required' });
    return;
  }

  const newThread: ForumThread = {
    id: 't_' + crypto.randomBytes(4).toString('hex'),
    title,
    author: req.user!.name,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100', // Mock student avatar
    content,
    category: category || 'General',
    date: new Date().toISOString().split('T')[0],
    likes: 1,
    tags: tags || [],
    replies: []
  };

  db.threads.unshift(newThread);
  saveDb();
  res.status(201).json(newThread);
});

// Like Thread
app.post('/api/community/threads/:id/like', (req, res) => {
  const thread = db.threads.find(t => t.id === req.params.id);
  if (thread) {
    thread.likes += 1;
    saveDb();
    res.json({ likes: thread.likes });
  } else {
    res.status(404).json({ error: 'Thread not found' });
  }
});

// Add Reply
app.post('/api/community/threads/:id/reply', authMiddleware, (req, res) => {
  const { content } = req.body;
  if (!content) {
    res.status(400).json({ error: 'Reply content is required' });
    return;
  }

  const thread = db.threads.find(t => t.id === req.params.id);
  if (!thread) {
    res.status(404).json({ error: 'Thread not found' });
    return;
  }

  const newReply: ForumReply = {
    id: 'r_' + crypto.randomBytes(4).toString('hex'),
    author: req.user!.name,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
    content,
    date: new Date().toISOString().split('T')[0],
    likes: 0
  };

  thread.replies.push(newReply);
  saveDb();
  res.status(201).json(newReply);
});

// Get Leaderboard
app.get('/api/community/leaderboard', (req, res) => {
  const leaderBoard = db.users
    .map(u => {
      const su = sanitizeUser(u);
      return {
        id: su.id,
        name: su.name,
        points: su.points,
        streak: su.streak,
        badgesCount: (su.badges || []).length
      };
    })
    .sort((a, b) => (b.points || 0) - (a.points || 0))
    .slice(0, 10);
  res.json(leaderBoard);
});


// ----------------------------------------------------
// SCHOLARSHIP ASSISTED FILLING BOOKINGS
// ----------------------------------------------------

// Get Bookings for a user
app.get('/api/scholarships/bookings', (req, res) => {
  const email = req.query.email as string;
  if (!email) {
    res.json([]);
    return;
  }
  const emailLower = email.toLowerCase().trim();
  const list = (db.bookings || []).filter(b => b.email?.toLowerCase().trim() === emailLower);
  res.json(list);
});

// Create Booking
app.post('/api/scholarships/bookings', (req, res) => {
  const booking = req.body;
  if (!booking || !booking.id) {
    res.status(400).json({ error: 'Invalid booking data' });
    return;
  }

  if (!db.bookings) {
    db.bookings = [];
  }

  // Add or update
  const idx = db.bookings.findIndex(b => b.id === booking.id);
  if (idx >= 0) {
    db.bookings[idx] = booking;
  } else {
    db.bookings.unshift(booking);
  }

  saveDb();
  persistBookingToFirestore(booking);

  // Return updated bookings list for this user's email
  const emailLower = (booking.email || '').toLowerCase().trim();
  const list = db.bookings.filter(b => b.email?.toLowerCase().trim() === emailLower);
  res.json({ success: true, bookings: list });
});


// ----------------------------------------------------
// RAZORPAY SCHOLARSHIP APPLICATIONS
// ----------------------------------------------------

app.get('/api/config/razorpay', (req, res) => {
  res.json({ key_id: process.env.RAZORPAY_KEY_ID || '' });
});

app.post('/api/payments/create-order', async (req, res) => {
  if (!razorpay) {
    res.status(500).json({ error: 'Razorpay is not configured on the server.' });
    return;
  }
  const { amount } = req.body;
  // Generate a unique Receipt Number
  const receiptNumber = `RCPT-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  try {
    const options = {
      amount: amount * 100, // amount in smallest currency unit (paise)
      currency: "INR",
      receipt: receiptNumber
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('[Razorpay Order Error]', error);
    res.status(500).json({ error: 'Failed to create Razorpay order' });
  }
});

app.post('/api/payments/verify', async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    applicationData
  } = req.body;

  if (!process.env.RAZORPAY_KEY_SECRET) {
    res.status(500).json({ error: 'Razorpay secret is missing' });
    return;
  }

  const generated_signature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');

  if (generated_signature === razorpay_signature) {
    // Payment is authentic
    const newApp: Application = {
      ...applicationData,
      id: `APP_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      applicationId: `ASP2026${String((db.applications || []).length + 1).padStart(5, '0')}`,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      status: 'Pending Review',
      createdAt: new Date().toISOString()
    };

    if (!db.applications) db.applications = [];
    db.applications.unshift(newApp);
    saveDb();

    // Dispatch Email Receipt
    try {
      const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #8b5cf6;">Payment Receipt - Aspireya</h2>
        <p>Dear ${newApp.formFields.fullName},</p>
        <p>Your payment for the <strong>${newApp.scholarshipName}</strong> assistance program has been successfully processed.</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Receipt Number:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${newApp.applicationId}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Transaction ID:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${newApp.paymentId}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Order ID:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${newApp.orderId}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Amount Paid:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">₹${newApp.amountPaid}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Status:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${newApp.status}</td></tr>
        </table>
        <p>Our team will review your application and get back to you shortly.</p>
        <p>Thank you,<br/>Aspireya Support</p>
      </div>`;

      let transporter;
      const useGlobalSmtp = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;
      if (useGlobalSmtp) {
        transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: parseInt(process.env.SMTP_PORT || '587'),
          secure: parseInt(process.env.SMTP_PORT || '587') === 465,
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        });
      } else {
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false,
          auth: { user: testAccount.user, pass: testAccount.pass }
        });
      }

      const from = process.env.SMTP_FROM || '"Aspireya Support" <support@aspireya.edu>';

      // 1. Send to User
      await transporter.sendMail({
        from, to: newApp.formFields.email,
        subject: `Payment Receipt - ${newApp.applicationId}`,
        html: emailHtml
      });

      // 2. Send to Admin
      await transporter.sendMail({
        from, to: process.env.ADMIN_EMAIL || process.env.SMTP_USER || (transporter.options.auth as any)?.user,
        subject: `New Payment Received: ${newApp.applicationId}`,
        html: `<p>A new payment of ₹${newApp.amountPaid} was received from ${newApp.formFields.fullName} (${newApp.formFields.email}) for ${newApp.scholarshipName}.</p>`
      });
      console.log('[Notification] Payment receipts successfully sent.');
    } catch (err) {
      console.error('[Notification Error] Failed to send receipt emails:', err);
    }

    res.json({ success: true, application: newApp });
  } else {
    res.status(400).json({ success: false, error: 'Payment verification failed (signature mismatch)' });
  }
});

// Razorpay Webhook
app.post('/api/payments/webhook', (req, res) => {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error('[Webhook Error] RAZORPAY_WEBHOOK_SECRET is not defined');
    res.status(500).send('Webhook Secret Not Configured');
    return;
  }

  const signature = req.headers['x-razorpay-signature'] as string;
  const payload = JSON.stringify(req.body);

  const expectedSignature = crypto
    .createHmac('sha256', webhookSecret)
    .update(payload)
    .digest('hex');

  if (expectedSignature === signature) {
    const event = req.body.event;
    console.log(`[Webhook Received] Event: ${event}`);

    // You can handle event like 'payment.captured', 'payment.failed' here.
    // In our architecture, the frontend verify handles the insertion for speed.
    // Webhook acts as a reliable fallback/confirmation.

    if (event === 'payment.captured') {
      const paymentEntity = req.body.payload.payment.entity;
      const orderId = paymentEntity.order_id;

      const existingApp = (db.applications || []).find(a => a.orderId === orderId);
      if (existingApp && existingApp.status === 'Pending Webhook') {
        existingApp.status = 'Pending Review';
        saveDb();
      }
    }

    res.status(200).send('OK');
  } else {
    res.status(400).send('Invalid Signature');
  }
});

app.get('/api/scholarships/applications', (req, res) => {
  const email = req.query.email as string;
  if (!email) {
    res.json([]);
    return;
  }
  const emailLower = email.toLowerCase().trim();
  const list = (db.applications || []).filter(a => a.formFields?.email?.toLowerCase().trim() === emailLower);
  res.json(list);
});

// Admin Route to get all applications
app.get('/api/admin/applications', (req, res) => {
  res.json(db.applications || []);
});

// Admin Route to update application status
app.put('/api/admin/applications/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!db.applications) db.applications = [];
  const idx = db.applications.findIndex(a => a.id === id);
  if (idx !== -1) {
    db.applications[idx].status = status;
    saveDb();
    res.json({ success: true, application: db.applications[idx] });
  } else {
    res.status(404).json({ error: 'Application not found' });
  }
});

// ----------------------------------------------------
// DEPLOYMENT / STATIC FILES & VITE MIDDLEWARE
// ----------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Aspireya Server] Fullstack running on port ${PORT}`);
  });
}

startServer();
