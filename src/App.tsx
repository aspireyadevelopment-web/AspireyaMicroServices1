/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, FormEvent, Suspense, lazy } from 'react';
import {
 Cpu,
 Database,
 Code,
 Smartphone,
 GitMerge,
 Cloud,
 Zap,
 Network,
 Shield,
 Star,
 BookOpen,
 Award,
 ArrowRight,
 LogOut,
 User,
 Lock,
 Mail,
 Plus,
 Search,
 MessageSquare,
 ThumbsUp,
 CheckCircle,
 TrendingUp,
 Send,
 Terminal,
 ChevronRight,
 Play,
 FileText,
 Sliders,
 Edit,
 PlusCircle,
 Check,
 Loader2,
 Sparkles,
 Filter,
 Calendar,
 Flame,
 Target,
 ChevronDown,
 ArrowLeft,
 BookMarked,
 HelpCircle,
 Info,
 Sun,
 Moon,
 Download
} from 'lucide-react';
const Visual3D = lazy(() => import('./components/Visual3D'));
const AnimatedHeroTitle = lazy(() => import('./components/AnimatedHeroTitle'));
const CareerIntelligenceDashboard = lazy(() => import('./components/CareerIntelligenceDashboard'));

import { getSanityClient, getSavedSanityConfig } from './lib/sanity';
import { Course, Category, Roadmap, CodingProblem, ForumThread, User as UserType } from './types';
import { fetchApi } from './services/api';
import {
 getCourses,
 getCourseById,
 getRoadmaps,
 getCategories,
 getBanner,
 getScholarships,
 getBlogs,
 getJobs,
 getEvents,
 getFAQs,
 getTestimonials,
 getAboutSection,
 getFeatures,
 getSiteConfig
} from './services/strapi';
import { STEP_PROCESS, Scholarship as ScholarshipType } from './scholarshipsData';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import firebaseConfig from '../firebase-applet-config.json';
// @ts-ignore
import logoImg from './logo.png';

const firebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(firebaseApp);

// Removed old AspireyaLogo SVG component.

const loadRazorpay = () => {
 return new Promise((resolve) => {
 if ((window as any).Razorpay) {
 resolve(true);
 return;
 }
 const script = document.createElement('script');
 script.src = 'https://checkout.razorpay.com/v1/checkout.js';
 script.onload = () => resolve(true);
 script.onerror = () => resolve(false);
 document.body.appendChild(script);
 });
};

const fileToBase64 = (file: File): Promise<string> => {
 return new Promise((resolve, reject) => {
 const reader = new FileReader();
 reader.readAsDataURL(file);
 reader.onload = () => resolve(reader.result as string);
 reader.onerror = error => reject(error);
 });
};

export default function App() {
 // Navigation & UI States
 const [activeTab, setActiveTab] = useState<'home' | 'courses' | 'roadmaps' | 'mentor' | 'scholarship' | 'community' | 'dashboard' | 'about' | 'contact' | 'admin' | 'cms' | 'practice'>('home');
 const [searchQuery, setSearchQuery] = useState('');
 const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
 const [categoryFilter, setCategoryFilter] = useState('All');
 const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

 // Authentication States
 const [user, setUser] = useState<UserType | null>(null);
 const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot' | null>(null);
 const [authName, setAuthName] = useState('');
 const [authEmail, setAuthEmail] = useState('');
 const [authPassword, setAuthPassword] = useState('');
 const [authPhone, setAuthPhone] = useState('');
 const [authEmailAlerts, setAuthEmailAlerts] = useState(true);
 const [authSMSAlerts, setAuthSMSAlerts] = useState(true);
 const [loginNotification, setLoginNotification] = useState<any>(null);
 const [authError, setAuthError] = useState('');
 const [authLoading, setAuthLoading] = useState(false);

 // Course Details States
 const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
 const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
 const [completedQuizAnswers, setCompletedQuizAnswers] = useState<Record<string, number>>({});
 const [quizScore, setQuizScore] = useState<number | null>(null);

 // Course Enrollment States
 const [enrollingCourseId, setEnrollingCourseId] = useState<string | null>(null);
 const [enrollFullName, setEnrollFullName] = useState('');
 const [enrollObjective, setEnrollObjective] = useState('Career Transition');
 const [enrollQualification, setEnrollQualification] = useState('Undergraduate');
 const [enrollHoursPerWeek, setEnrollHoursPerWeek] = useState('5-10 hours');
 const [enrollExperienceLevel, setEnrollExperienceLevel] = useState('Beginner');
 const [enrollAgreed, setEnrollAgreed] = useState(false);
 const [enrollSubmitting, setEnrollSubmitting] = useState(false);
 const [playingLessonId, setPlayingLessonId] = useState<string | null>(null);
 const [enrolledSuccessCourseId, setEnrolledSuccessCourseId] = useState<string | null>(null);

 const [profilePhone, setProfilePhone] = useState('');
 const [profileEmailNotifications, setProfileEmailNotifications] = useState(true);
 const [profileSmsNotifications, setProfileSmsNotifications] = useState(true);
 const [profileSaving, setProfileSaving] = useState(false);

 const [smtpHost, setSmtpHost] = useState('');
 const [smtpPort, setSmtpPort] = useState('587');
 const [smtpUser, setSmtpUser] = useState('');
 const [smtpPass, setSmtpPass] = useState('');
 const [smtpFrom, setSmtpFrom] = useState('');

 const [gmailToken, setGmailToken] = useState<string | null>(localStorage.getItem('aspireya_gmail_token'));
 const [gmailEmail, setGmailEmail] = useState<string | null>(localStorage.getItem('aspireya_gmail_email'));
 const [isConnectingGmail, setIsConnectingGmail] = useState(false);
 const [deliveryTab, setDeliveryTab] = useState<'oauth' | 'smtp'>('oauth');

 useEffect(() => {
 setPlayingLessonId(null);
 }, [activeLessonId]);

 useEffect(() => {
 if (user) {
 setProfilePhone(user.phone || '');
 setProfileEmailNotifications(user.emailNotificationsEnabled !== false);
 setProfileSmsNotifications(user.smsNotificationsEnabled !== false);
 setSmtpHost(user.smtpSettings?.host || '');
 setSmtpPort(user.smtpSettings?.port || '587');
 setSmtpUser(user.smtpSettings?.user || '');
 setSmtpPass(user.smtpSettings?.pass || '');
 setSmtpFrom(user.smtpSettings?.from || '');
 }
 }, [user]);

 // Coding Practice States
 const [selectedProblem, setSelectedProblem] = useState<CodingProblem | null>(null);
 const [codeLanguage, setCodeLanguage] = useState<'javascript' | 'python'>('javascript');
 const [userCode, setUserCode] = useState('');
 const [codeSubmitting, setCodeSubmitting] = useState(false);
 const [codeResult, setCodeResult] = useState<{ success: boolean; message: string } | null>(null);

 // Scholarship States
 const [selectedSchCategory, setSelectedSchCategory] = useState<string>('All');
 const [schSearchQuery, setSchSearchQuery] = useState<string>('');
 const [schAssistanceModalOpen, setSchAssistanceModalOpen] = useState<boolean>(false);
 const [schSelectedForAssistance, setSchSelectedForAssistance] = useState<ScholarshipType | null>(null);
 const [schBookingName, setSchBookingName] = useState<string>('');
 const [schBookingPhone, setSchBookingPhone] = useState<string>('');
 const [schBookingEmail, setSchBookingEmail] = useState<string>('');
 const [schBookingCollege, setSchBookingCollege] = useState<string>('');
 const [schBookingCourse, setSchBookingCourse] = useState<string>('');
 const [schBookingYear, setSchBookingYear] = useState<string>('');
 const [schBookingAadhaar, setSchBookingAadhaar] = useState<string>('');
 const [schBookingNotes, setSchBookingNotes] = useState<string>('');
 const [schBookingFile, setSchBookingFile] = useState<string>(''); // Base64 encoded file
 const [schBookingPlan, setSchBookingPlan] = useState<'standard' | 'premium'>('standard');
 const [schBookingSubmitting, setSchBookingSubmitting] = useState<boolean>(false);
 const [schBookingSuccess, setSchBookingSuccess] = useState<any | null>(null);
 const [schBookingsList, setSchBookingsList] = useState<any[]>([]);
 const [expandedSchId, setExpandedSchId] = useState<string | null>(null);
 const [selectedStepIndex, setSelectedStepIndex] = useState<number>(1);

 useEffect(() => {
 if (activeTab === 'admin' && user?.role === 'admin') {
 fetchApi('/admin/applications')
 .then(data => setAdminApplications(data || []))
 .catch(err => console.error(err));
 }
 }, [activeTab, user]);

 // Initialize and save scholarship bookings from/to localStorage
 useEffect(() => {
 const saved = localStorage.getItem('aspireya_scholarship_bookings');
 if (saved) {
 try {
 setSchBookingsList(JSON.parse(saved));
 } catch (e) {
 console.error('Error parsing scholarship bookings', e);
 }
 }
 }, []);

 const saveSchBookings = (updated: any[]) => {
 setSchBookingsList(updated);
 localStorage.setItem('aspireya_scholarship_bookings', JSON.stringify(updated));
 };

 // Fetch scholarship bookings from backend on user/email change
 useEffect(() => {
 const emailToFetch = user?.email || localStorage.getItem('aspireya_last_email');
 if (emailToFetch) {
 fetchApi(`/scholarships/bookings?email=${encodeURIComponent(emailToFetch)}`)
 .then((bookings) => {
 if (Array.isArray(bookings)) {
 setSchBookingsList(bookings);
 localStorage.setItem('aspireya_scholarship_bookings', JSON.stringify(bookings));
 }
 })
 .catch((e) => console.error('Error fetching scholarship bookings from backend:', e));
 }
 }, [user]);

 // AI Mentor Chat States
 const [mentorInput, setMentorInput] = useState('');
 const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model'; content: string }[]>([
 {
 role: 'model',
 content: "Hello! I am your Aspireya AI Mentor. Ask me any question about Neural Networks, Web Development paradigms, System Design trade-offs, or request resume feedback! How can I help you build today?"
 }
 ]);
 const [chatLoading, setChatLoading] = useState(false);

 // Community Forum States
 const [forumThreads, setForumThreads] = useState<ForumThread[]>([]);
 const [leaderboard, setLeaderboard] = useState<any[]>([]);
 const [selectedThread, setSelectedThread] = useState<ForumThread | null>(null);
 const [newThreadTitle, setNewThreadTitle] = useState('');
 const [newThreadContent, setNewThreadContent] = useState('');
 const [newThreadCategory, setNewThreadCategory] = useState('General');
 const [newThreadTags, setNewThreadTags] = useState('');
 const [newReplyContent, setNewReplyContent] = useState('');

 // Course Catalog State
 const [courses, setCourses] = useState<Course[]>([]);
 const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
 const [categories, setCategories] = useState<Category[]>([]);
 const [problems, setProblems] = useState<any[]>([]);

 // Scholarship list state (dynamic state to allow CMS overrides)
 const [scholarships, setScholarships] = useState<ScholarshipType[]>([]);

 // Sanity CMS Live States
 const [cmsCourses, setCmsCourses] = useState<any[]>([]);
 const [cmsBlogs, setCmsBlogs] = useState<any[]>([]);
 const [cmsJobs, setCmsJobs] = useState<any[]>([]);
 const [cmsScholarships, setCmsScholarships] = useState<any[]>([]);
 const [cmsEvents, setCmsEvents] = useState<any[]>([]);
 const [cmsFaqs, setCmsFaqs] = useState<any[]>([]);
 const [cmsTestimonials, setCmsTestimonials] = useState<any[]>([]);
 const [cmsAbout, setCmsAbout] = useState<any>(null);
 const [cmsFeatures, setCmsFeatures] = useState<any[]>([]);
 const [cmsSiteConfig, setCmsSiteConfig] = useState<any>(null);
 const [cmsBanner, setCmsBanner] = useState<any>(null);
 const [cmsLoading, setCmsLoading] = useState<boolean>(false);
 const [cmsError, setCmsError] = useState<string | null>(null);

 // Admin states
 const [adminApplications, setAdminApplications] = useState<any[]>([]);
 const [adminTitle, setAdminTitle] = useState('');
 const [adminCategory, setAdminCategory] = useState('');
 const [adminDifficulty, setAdminDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
 const [adminDesc, setAdminDesc] = useState('');

 // Floating Particles Background Option (Light vs Dark state)
 const [isLightMode, setIsLightMode] = useState(true);

 // Trigger brief Toast messages
 const triggerToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
 setToast({ message, type });
 setTimeout(() => setToast(null), 4000);
 };

 const buildCategoryCards = (sourceCourses: Course[]) => {
 const uniqueCategories = Array.from(new Map(sourceCourses.map((course) => [course.category, course])).values());
 const iconNames = ['Cpu', 'Database', 'Code', 'Smartphone', 'GitMerge', 'Cloud', 'Zap', 'Network', 'Shield'];
 const gradients = [
 'from-purple-600/20 to-purple-800/10 border-purple-500/30',
 'from-blue-600/20 to-blue-800/10 border-blue-500/30',
 'from-teal-600/20 to-teal-800/10 border-teal-500/30',
 'from-pink-600/20 to-pink-800/10 border-pink-500/30',
 'from-amber-600/20 to-amber-800/10 border-amber-500/30',
 'from-sky-600/20 to-sky-800/10 border-sky-500/30'
 ];

 return uniqueCategories.map((course, index) => ({
 id: course.category.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
 name: course.category,
 icon: iconNames[index % iconNames.length],
 gradient: gradients[index % gradients.length],
 coursesCount: sourceCourses.filter((item) => item.category === course.category).length,
 })) as Category[];
 };

 // On Mount: Load Initial Data & Session Check
 useEffect(() => {
 loadCatalog();
 checkSession();
 loadForumThreads();
 loadLeaderboard();
 }, []);

 async function loadCatalog() {
 setCmsLoading(true);
 setCmsError(null);
 try {
 // Local practice API fallback
 const problemsData = await fetchApi('/practice').catch(() => []);
 setProblems(problemsData);

 console.log('[Strapi CMS] Fetching contents...');

 const [
 fetchedCourses,
 fetchedRoadmaps,
 fetchedCategories,
 fetchedScholarships,
 fetchedBlogs,
 fetchedJobs,
 fetchedEvents,
 fetchedFaqs,
 fetchedTestimonials,
 fetchedBanner,
 fetchedAbout,
 fetchedFeatures,
 fetchedSiteConfig
 ] = await Promise.all([
 getCourses(),
 getRoadmaps(),
 getCategories(),
 getScholarships(),
 getBlogs(),
 getJobs(),
 getEvents(),
 getFAQs(),
 getTestimonials(),
 getBanner(),
 getAboutSection(),
 getFeatures(),
 getSiteConfig()
 ]);

 setCourses(fetchedCourses);
 setRoadmaps(fetchedRoadmaps);
 setCategories(fetchedCategories);
 setScholarships(fetchedScholarships);
 setCmsBlogs(fetchedBlogs);
 setCmsJobs(fetchedJobs);
 setCmsEvents(fetchedEvents);
 setCmsFaqs(fetchedFaqs);
 setCmsTestimonials(fetchedTestimonials);
 setCmsBanner(fetchedBanner);
 setCmsAbout(fetchedAbout);
 setCmsFeatures(fetchedFeatures);
 setCmsSiteConfig(fetchedSiteConfig);

 } catch (e: any) {
 console.error('[CMS Sync Error]:', e);
 setCmsError(e.message || 'Error occurred while syncing with CMS.');
 } finally {
 setCmsLoading(false);
 }
 }

 async function checkSession() {
 const token = localStorage.getItem('aspireya_token');
 if (!token) return;
 try {
 const data = await fetchApi('/auth/me');
 if (data.user) {
 setUser(data.user);
 localStorage.setItem('aspireya_last_email', data.user.email);
 }
 } catch (e) {
 localStorage.removeItem('aspireya_token');
 }
 }

 async function loadForumThreads() {
 try {
 const data = await fetchApi('/community/threads');
 setForumThreads(data);
 } catch (e) {
 console.error(e);
 }
 }

 async function loadLeaderboard() {
 try {
 const data = await fetchApi('/community/leaderboard');
 setLeaderboard(data);
 } catch (e) {
 console.error(e);
 }
 }

 // Handle Login & Register Actions
 const handleAuthSubmit = async (e: React.FormEvent) => {
 e.preventDefault();
 setAuthError('');
 setAuthLoading(true);

 try {
 if (authMode === 'register') {
 const data = await fetchApi('/auth/register', {
 method: 'POST',
 body: JSON.stringify({
 name: authName,
 email: authEmail,
 password: authPassword,
 phone: authPhone || undefined,
 emailNotificationsEnabled: authEmailAlerts,
 smsNotificationsEnabled: authSMSAlerts
 })
 });
 localStorage.setItem('aspireya_token', data.token);
 localStorage.setItem('aspireya_last_email', data.user.email);
 setUser(data.user);
 triggerToast(`Welcome to Aspireya, ${data.user.name}! 🚀`, 'success');
 setAuthMode(null);
 } else if (authMode === 'login') {
 const data = await fetchApi('/auth/login', {
 method: 'POST',
 body: JSON.stringify({ email: authEmail, password: authPassword })
 });
 localStorage.setItem('aspireya_token', data.token);
 localStorage.setItem('aspireya_last_email', data.user.email);
 setUser(data.user);

 let notificationObj = data.notification;

 // Dispatch real-time security alert via Gmail API if token is active
 if (localStorage.getItem('aspireya_gmail_token')) {
 if (notificationObj) {
 notificationObj = {
 ...notificationObj,
 email: {
 ...notificationObj.email,
 isGmailApiPending: true,
 to: data.user.email
 }
 };
 } else {
 notificationObj = {
 email: {
 sent: true,
 to: data.user.email,
 isGmailApiPending: true
 }
 };
 }
 setLoginNotification(notificationObj);

 sendRealGmailLoginNotification(data.user.email, data.user.name)
 .then(() => {
 setLoginNotification((prev: any) => {
 if (!prev) return null;
 return {
 ...prev,
 email: {
 ...prev.email,
 isGmailApiPending: false,
 isGmailApiSuccess: true,
 previewUrl: null
 }
 };
 });
 })
 .catch((err) => {
 setLoginNotification((prev: any) => {
 if (!prev) return null;
 return {
 ...prev,
 email: {
 ...prev.email,
 isGmailApiPending: false,
 isGmailApiSuccess: false,
 gmailError: err.message
 }
 };
 });
 });
 } else {
 if (notificationObj) {
 setLoginNotification(notificationObj);
 }
 }

 triggerToast(`Welcome back, ${data.user.name}!`, 'success');
 setAuthMode(null);
 } else if (authMode === 'forgot') {
 const data = await fetchApi('/auth/reset-password', {
 method: 'POST',
 body: JSON.stringify({ email: authEmail, newPassword: authPassword })
 });
 triggerToast(data.message, 'success');
 setAuthMode('login');
 }
 loadLeaderboard();
 } catch (err: any) {
 setAuthError(err.message || 'Authentication error occurred.');
 } finally {
 setAuthLoading(false);
 }
 };

 const handleLogout = () => {
 localStorage.removeItem('aspireya_token');
 setUser(null);
 triggerToast('Logged out successfully', 'info');
 setActiveTab('home');
 };

 const handleUpdateProfileNotifications = async (e: React.FormEvent) => {
 e.preventDefault();
 setProfileSaving(true);
 try {
 const data = await fetchApi('/auth/profile', {
 method: 'PUT',
 body: JSON.stringify({
 phone: profilePhone,
 emailNotificationsEnabled: profileEmailNotifications,
 smsNotificationsEnabled: profileSmsNotifications,
 smtpSettings: smtpHost ? {
 host: smtpHost,
 port: smtpPort,
 user: smtpUser,
 pass: smtpPass,
 from: smtpFrom || undefined
 } : null
 })
 });
 setUser(data.user);
 triggerToast('Security notification settings saved successfully! 🔔', 'success');
 } catch (err: any) {
 triggerToast('Failed to save settings: ' + err.message, 'error');
 } finally {
 setProfileSaving(false);
 }
 };

 const handleConnectGmail = async () => {
 setIsConnectingGmail(true);
 try {
 const provider = new GoogleAuthProvider();
 provider.addScope('https://www.googleapis.com/auth/gmail.send');

 const result = await signInWithPopup(auth, provider);
 const credential = GoogleAuthProvider.credentialFromResult(result);
 const token = credential?.accessToken;
 const email = result.user.email;

 if (token && email) {
 setGmailToken(token);
 setGmailEmail(email);
 localStorage.setItem('aspireya_gmail_token', token);
 localStorage.setItem('aspireya_gmail_email', email);
 triggerToast(`Successfully connected Google Account: ${email} 🛡️`, 'success');
 } else {
 throw new Error('Failed to retrieve authorization token from Google.');
 }
 } catch (err: any) {
 console.error(err);
 triggerToast('Google Gmail OAuth failed: ' + err.message, 'error');
 } finally {
 setIsConnectingGmail(false);
 }
 };

 const handleDisconnectGmail = () => {
 setGmailToken(null);
 setGmailEmail(null);
 localStorage.removeItem('aspireya_gmail_token');
 localStorage.removeItem('aspireya_gmail_email');
 triggerToast('Disconnected Gmail Account.', 'info');
 };

 const handleSendTestGmail = async () => {
 if (!gmailToken) {
 triggerToast('Please connect your Gmail account first.', 'error');
 return;
 }
 try {
 const to = gmailEmail || user?.email || 'me';
 const subject = '🔔 Aspireya Gmail API Test Alert';
 const body = `Hello! This is a real test email sent from your connected Gmail Account on Aspireya. Your security integration is fully active!`;

 const emailContent = [
 `To: ${to}`,
 `Subject: ${subject}`,
 'Content-Type: text/html; charset=utf-8',
 'MIME-Version: 1.0',
 '',
 `<html><body><h3>${subject}</h3><p>${body}</p></body></html>`
 ].join('\r\n');

 const encodedEmail = btoa(unescape(encodeURIComponent(emailContent)))
 .replace(/\+/g, '-')
 .replace(/\//g, '_')
 .replace(/=+$/, '');

 const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
 method: 'POST',
 headers: {
 'Authorization': `Bearer ${gmailToken}`,
 'Content-Type': 'application/json',
 },
 body: JSON.stringify({ raw: encodedEmail })
 });

 if (!response.ok) {
 const errData = await response.json().catch(() => ({}));
 throw new Error(errData.error?.message || `HTTP error ${response.status}`);
 }

 triggerToast('Test email sent successfully via Gmail API! Check your personal inbox. 📥', 'success');
 } catch (err: any) {
 triggerToast('Gmail API dispatch failed: ' + err.message, 'error');
 }
 };

 const sendRealGmailLoginNotification = async (userEmail: string, userName: string) => {
 const token = localStorage.getItem('aspireya_gmail_token');
 if (!token) throw new Error('No Gmail OAuth token connected.');

 const subject = '🛡️ Real-Time Security Alert: Successful Login to Aspireya';
 const body = `
 <div style="font-family: sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; max-width: 600px;">
 <h2 style="color: #7c3aed; margin-top: 0;">Successful Login Notification</h2>
 <p>Hello <strong>${userName}</strong>,</p>
 <p>This is a secure real-time notification confirming a successful sign-in to your Aspireya student account (${userEmail}).</p>
 <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0; border: 1px solid #f1f5f9;">
 <p style="margin: 0; font-size: 14px; color: #475569;"><strong>Sign-In Details:</strong></p>
 <ul style="margin: 8px 0 0 0; padding-left: 20px; font-size: 13px; color: #64748b;">
 <li><strong>Timestamp:</strong> ${new Date().toLocaleString()}</li>
 <li><strong>Device Status:</strong> Connected & Secured</li>
 <li><strong>Delivery Mode:</strong> Google Workspace Gmail API</li>
 </ul>
 </div>
 <p style="font-size: 13px; color: #94a3b8; margin-bottom: 0;">If this was not you, please secure your credentials immediately.</p>
 </div>
 `;

 const emailContent = [
 `To: ${userEmail}`,
 `Subject: ${subject}`,
 'Content-Type: text/html; charset=utf-8',
 'MIME-Version: 1.0',
 '',
 `<html><body>${body}</body></html>`
 ].join('\r\n');

 const encodedEmail = btoa(unescape(encodeURIComponent(emailContent)))
 .replace(/\+/g, '-')
 .replace(/\//g, '_')
 .replace(/=+$/, '');

 const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
 method: 'POST',
 headers: {
 'Authorization': `Bearer ${token}`,
 'Content-Type': 'application/json',
 },
 body: JSON.stringify({ raw: encodedEmail })
 });

 if (!response.ok) {
 const errData = await response.json().catch(() => ({}));
 throw new Error(errData.error?.message || `HTTP ${response.status}`);
 }
 console.log('[Gmail API] Login notification email sent successfully!');
 return true;
 };

 // Course interactions
 const handleSelectCourse = async (courseId: string) => {
 try {
 const courseDetails = await getCourseById(courseId);
 setSelectedCourse(courseDetails);
 // Start with first lesson
 if (courseDetails.modules?.[0]?.lessons?.[0]) {
 setActiveLessonId(courseDetails.modules[0].lessons[0].id);
 }
 setCompletedQuizAnswers({});
 setQuizScore(null);
 setActiveTab('courses');
 } catch (err: any) {
 triggerToast('Error loading course details: ' + err.message, 'error');
 }
 };

 const handleCourseClick = (courseId: string) => {
 if (!user) {
 setAuthMode('login');
 triggerToast('Please sign in to enroll and start learning!', 'info');
 return;
 }
 const isEnrolled = user.enrolledCourses?.includes(courseId);
 if (isEnrolled) {
 handleSelectCourse(courseId);
 } else {
 setEnrollingCourseId(courseId);
 setEnrollFullName(user.name);
 setEnrollAgreed(false);
 }
 };

 const handleEnrollSubmit = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!enrollingCourseId) return;
 if (!enrollFullName.trim()) {
 triggerToast('Please enter your full name', 'error');
 return;
 }
 if (!enrollAgreed) {
 triggerToast('You must agree to the academic honor code to enroll', 'error');
 return;
 }

 setEnrollSubmitting(true);
 try {
 const data = await fetchApi(`/courses/${enrollingCourseId}/enroll`, {
 method: 'POST',
 body: JSON.stringify({
 fullName: enrollFullName,
 objective: enrollObjective,
 qualification: enrollQualification,
 hoursPerWeek: enrollHoursPerWeek,
 experienceLevel: enrollExperienceLevel
 })
 });

 setUser(data.user);
 triggerToast('Successfully enrolled in the course! 🎓 +100 XP granted!', 'success');
 const courseIdToStart = enrollingCourseId;
 setEnrollingCourseId(null);
 setEnrolledSuccessCourseId(courseIdToStart);
 } catch (err: any) {
 triggerToast('Enrollment failed: ' + err.message, 'error');
 } finally {
 setEnrollSubmitting(false);
 }
 };

 const handleBookmarkCourse = async (courseId: string) => {
 if (!user) {
 setAuthMode('login');
 triggerToast('Please sign in to bookmark courses', 'info');
 return;
 }
 try {
 const data = await fetchApi(`/courses/${courseId}/bookmark`, { method: 'POST' });
 setUser({ ...user, bookmarks: data.bookmarks });
 triggerToast('Wishlist updated!', 'success');
 } catch (e: any) {
 triggerToast(e.message, 'error');
 }
 };

 const handleLessonComplete = async (courseId: string, lessonId: string) => {
 if (!user) {
 triggerToast('Please sign in to save your learning progress!', 'info');
 return;
 }
 try {
 const data = await fetchApi(`/courses/${courseId}/lessons/${lessonId}/complete`, { method: 'POST' });
 setUser(data.user);
 triggerToast('Lesson completed! +50 Learning points earned! ⚡', 'success');
 } catch (e: any) {
 triggerToast(e.message, 'error');
 }
 };

 // Quiz Handling
 const handleSelectQuizOption = (questionId: string, optionIdx: number) => {
 setCompletedQuizAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
 };

 const handleSubmitQuiz = (lesson: any) => {
 if (!lesson.quiz) return;
 let correctCount = 0;
 lesson.quiz.forEach((q: any) => {
 if (completedQuizAnswers[q.id] === q.correctAnswer) {
 correctCount++;
 }
 });
 setQuizScore(correctCount);
 if (correctCount === lesson.quiz.length) {
 triggerToast('100% Perfect! Amazing retention. Proceed with certification!', 'success');
 } else {
 triggerToast(`You scored ${correctCount}/${lesson.quiz.length}. Try revising the lesson markdown.`, 'info');
 }
 };

 // Practice Solving & Code runner
 const handleSelectProblem = async (problemId: string) => {
 try {
 const details = await fetchApi(`/practice/${problemId}`);
 setSelectedProblem(details);
 setUserCode(details.defaultCode[codeLanguage] || '// Write your code here');
 setActiveTab('practice');
 } catch (e: any) {
 triggerToast(e.message, 'error');
 }
 };

 const handleRunCode = async () => {
 if (!user) {
 setAuthMode('login');
 triggerToast('Please sign in to submit your solution.', 'info');
 return;
 }
 if (!selectedProblem) return;
 setCodeSubmitting(true);
 setCodeResult(null);

 try {
 const result = await fetchApi(`/practice/${selectedProblem.id}/submit`, {
 method: 'POST',
 body: JSON.stringify({ code: userCode, language: codeLanguage })
 });
 setCodeResult({ success: result.success, message: result.message });
 if (result.success) {
 setUser(result.user);
 triggerToast('Challenge Solved! +150 Points and Badge Unlocked! 🔮', 'success');
 }
 } catch (e: any) {
 setCodeResult({ success: false, message: e.message || 'Execution error.' });
 } finally {
 setCodeSubmitting(false);
 }
 };

 // AI Mentor Chat Handler
 const handleSendMessage = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!mentorInput.trim()) return;

 const userMsg = mentorInput;
 setMentorInput('');
 setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
 setChatLoading(true);

 try {
 const response = await fetch('/api/ai/mentor', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ message: userMsg, history: chatHistory })
 });
 const data = await response.json();
 if (response.ok) {
 setChatHistory(prev => [...prev, { role: 'model', content: data.reply }]);
 } else {
 setChatHistory(prev => [...prev, { role: 'model', content: `[AI Mentor Error]: ${data.error || 'Connection lag'}` }]);
 }
 } catch (err: any) {
 setChatHistory(prev => [...prev, { role: 'model', content: `Unable to access neural node: ${err.message}` }]);
 } finally {
 setChatLoading(false);
 }
 };

 // Forum Threads
 const handleCreateThread = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!user) {
 setAuthMode('login');
 return;
 }
 if (!newThreadTitle.trim() || !newThreadContent.trim()) return;

 try {
 const tagsArray = newThreadTags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
 await fetchApi('/community/threads', {
 method: 'POST',
 body: JSON.stringify({
 title: newThreadTitle,
 content: newThreadContent,
 category: newThreadCategory,
 tags: tagsArray
 })
 });
 triggerToast('Your thread has been posted to the forum community!', 'success');
 setNewThreadTitle('');
 setNewThreadContent('');
 setNewThreadTags('');
 loadForumThreads();
 } catch (err: any) {
 triggerToast(err.message, 'error');
 }
 };

 const handleLikeThread = async (threadId: string) => {
 try {
 const data = await fetchApi(`/community/threads/${threadId}/like`, { method: 'POST' });
 setForumThreads(prev => prev.map(t => t.id === threadId ? { ...t, likes: data.likes } : t));
 if (selectedThread && selectedThread.id === threadId) {
 setSelectedThread({ ...selectedThread, likes: data.likes });
 }
 } catch (e: any) {
 triggerToast(e.message, 'error');
 }
 };

 const handleAddReply = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!user) {
 setAuthMode('login');
 return;
 }
 if (!newReplyContent.trim() || !selectedThread) return;

 try {
 const reply = await fetchApi(`/community/threads/${selectedThread.id}/reply`, {
 method: 'POST',
 body: JSON.stringify({ content: newReplyContent })
 });
 setSelectedThread({
 ...selectedThread,
 replies: [...selectedThread.replies, reply]
 });
 setNewReplyContent('');
 loadForumThreads();
 triggerToast('Reply submitted!', 'success');
 } catch (err: any) {
 triggerToast(err.message, 'error');
 }
 };

 const handleAdminAddCourse = () => {
 triggerToast('Mock Course Created on Admin Node! Course catalog re-indexed.', 'success');
 setAdminTitle('');
 setAdminDesc('');
 };

 // Filters
 const filteredCourses = courses.filter(c => {
 const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
 c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
 c.category.toLowerCase().includes(searchQuery.toLowerCase());
 const matchesDifficulty = difficultyFilter === 'All' || c.difficulty === difficultyFilter;
 const matchesCategory = categoryFilter === 'All' || c.category === categoryFilter;
 return matchesSearch && matchesDifficulty && matchesCategory;
 });

 const iconMap: Record<string, any> = { Cpu, Database, Code, Smartphone, GitMerge, Cloud, Zap, Network, Shield };
 const totalCompletedLessons = user?.completedLessons?.length || 0;
 const totalPoints = user?.points || 0;
 const totalCompletedCourses = user?.completedCourses?.length || 0;
 const totalStudentsCount = courses.reduce((sum, course) => sum + (course.studentsCount || 0), 0);
 const studentCountLabel = totalStudentsCount > 0 ? `${Math.max(1, Math.round(totalStudentsCount / 1000))}K+` : '10K+';
 const homeStats = [
 { count: `${courses.length > 0 ? courses.length : '100+'}`, label: 'Live Guided Courses', icon: BookOpen, color: 'text-purple-400' },
 { count: studentCountLabel, label: 'Global Registered Students', icon: User, color: 'text-cyan-400' },
 { count: `${problems.length > 0 ? problems.length : '500+'}`, label: 'Interactive Coding Problems', icon: Code, color: 'text-pink-400' },
 { count: `${roadmaps.length > 0 ? roadmaps.length : '50+'}`, label: 'Structured Roadmaps', icon: Award, color: 'text-amber-400' }
 ];
 const homeCategories = categories.length > 0 ? categories.map((cat) => ({
 ...cat,
 icon: iconMap[cat.icon] || Code,
 desc: `Browse ${cat.name.toLowerCase()} learning paths and live curriculum updates from Strapi.`
 })) : [];

 return (
 <div className="min-h-screen relative flex flex-col transition-all duration-300 bg-[#FAFAFC] text-[#0F172A]">

 {/* Subtle grid line layer */}
 <div className="absolute inset-0 grid-bg pointer-events-none opacity-60 z-0" />

 {/* NAVBAR */}
 <header id="nav-header" className="sticky top-0 w-full bg-white/90 border-b border-[#E5E7EB] px-4 md:px-8 py-3 flex items-center justify-between z-50 transition-all duration-300 shadow-sm">
 <div className="flex items-center cursor-pointer" onClick={() => { setActiveTab('home'); setSelectedCourse(null); }}>
 <img src={logoImg} alt="Aspireya Logo" className="h-13 w-auto object-contain hover:scale-105 transition-transform duration-300" />
 </div>

 {/* Desktop nav menu */}
 <nav className="hidden xl:flex items-center gap-1">
 {[
 { id: 'home', label: 'Home' },
 { id: 'courses', label: 'Courses' },
 { id: 'roadmaps', label: 'Roadmaps' },
 { id: 'mentor', label: 'AI Mentor' },
 { id: 'scholarship', label: 'Scholarships' },
 { id: 'community', label: 'Community' },

 { id: 'about', label: 'About' },
 { id: 'contact', label: 'Contact' },
 ...(user?.role === 'admin' ? [{ id: 'admin', label: 'Admin Panel' }] : [])
 ].map(tab => (
 <button
 id={`nav-link-${tab.id}`}
 key={tab.id}
 onClick={() => {
 setActiveTab(tab.id as any);
 setSelectedCourse(null);
 setSelectedProblem(null);
 }}
 className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
 activeTab === tab.id
 ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9A3C] text-slate-900 shadow-md shadow-orange-200'
 : 'text-[#64748B] hover:text-[#0F172A] hover:bg-orange-50'
 }`}
 >
 {tab.label}
 </button>
 ))}
 </nav>

 {/* User Account Area / Auth buttons */}
 <div className="flex items-center gap-3">
 {user ? (
 <div className="flex items-center gap-2.5">
 <div
 onClick={() => { setActiveTab('dashboard'); setSelectedCourse(null); }}
 className="cursor-pointer hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 border border-orange-100 transition-colors"
 >
 <div className="relative">
 <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#FF7A00] to-[#A855F7] flex items-center justify-center font-bold text-xs text-slate-900">
 {user.name.charAt(0).toUpperCase()}
 </div>
 {user.streak > 0 && (
 <div className="absolute -bottom-1 -right-1 bg-amber-500 text-[9px] px-1 rounded-full text-black font-bold flex items-center">
 <Flame className="w-2 h-2 fill-current" />
 {user.streak}
 </div>
 )}
 </div>
 <div className="text-left">
 <p className="text-xs font-semibold text-[#0F172A] truncate max-w-[80px]">{user.name}</p>
 <p className="text-[10px] text-[#FF7A00] font-mono">{user.points} XP</p>
 </div>
 </div>

 <button
 id="btn-logout"
 onClick={handleLogout}
 className="p-2 rounded-lg text-[#64748B] hover:text-red-600 hover:bg-red-50 border border-[#E5E7EB] transition-colors"
 title="Logout"
 >
 <LogOut className="w-4.5 h-4.5" />
 </button>
 </div>
 ) : (
 <div className="flex items-center gap-2">
 <button
 id="btn-login-open"
 onClick={() => { setAuthMode('login'); setAuthError(''); }}
 className="px-3.5 py-1.5 text-sm text-[#64748B] hover:text-[#0F172A] font-medium transition-colors"
 >
 Login
 </button>
 <button
 id="btn-register-open"
 onClick={() => { setAuthMode('register'); setAuthError(''); }}
 className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#FF7A00] to-[#FF9A3C] hover:from-[#e06a00] hover:to-[#FF7A00] text-sm text-slate-900 font-semibold shadow-md shadow-orange-200 transition-all hover:scale-[1.02]"
 >
 Register
 </button>
 </div>
 )}

 <button
 onClick={() => setIsLightMode(!isLightMode)}
 className="p-2 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#64748B] hover:text-[#FF7A00] border border-[#E5E7EB] cursor-pointer flex items-center justify-center transition-all duration-300 hover:scale-105 ml-2"
 title={isLightMode ? "Switch to Dark" : "Switch to Light"}
 >
 {isLightMode ? (
 <Moon className="w-4.5 h-4.5 text-indigo-400 fill-indigo-400 animate-pulse" />
 ) : (
 <Sun className="w-4.5 h-4.5 text-amber-400 fill-amber-400" />
 )}
 </button>
 </div>
 </header>

 {/* MOBILE NAV BAR */}
 <div className="xl:hidden w-full bg-white/95 border-b border-[#E5E7EB] py-2 px-4 flex gap-1.5 overflow-x-auto scrollbar-none z-40 relative shadow-sm">
 {[
 { id: 'home', label: 'Home' },
 { id: 'courses', label: 'Courses' },
 { id: 'roadmaps', label: 'Roadmaps' },
 { id: 'mentor', label: 'AI Mentor' },
 { id: 'scholarship', label: 'Scholarships' },
 { id: 'community', label: 'Community' },

 { id: 'about', label: 'About' },
 { id: 'contact', label: 'Contact' }
 ].map(tab => (
 <button
 key={tab.id}
 onClick={() => { setActiveTab(tab.id as any); setSelectedCourse(null); setSelectedProblem(null); }}
 className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${activeTab === tab.id ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9A3C] text-slate-900 shadow-sm' : 'bg-gray-100 text-[#64748B] hover:bg-orange-50'}`}
 >
 {tab.label}
 </button>
 ))}
 </div>

 {/* TOAST SYSTEM */}
 {toast && (
 <div className="fixed bottom-6 right-6 z-50 max-w-sm flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl bg-white border-[#E5E7EB]">
 <div className={`p-1.5 rounded-lg ${
 toast.type === 'success' ? 'bg-orange-50 text-[#FF7A00]' :
 toast.type === 'error' ? 'bg-red-50 text-red-500' : 'bg-purple-50 text-[#A855F7]'
 }`}>
 {toast.type === 'success' ? <Check className="w-4 h-4" /> : <Info className="w-4 h-4" />}
 </div>
 <div>
 <p className="text-xs text-[#0F172A] font-medium">{toast.message}</p>
 </div>
 </div>
 )}

 {/* AUTHENTICATION MODAL */}
 {authMode && (
 <div className="fixed inset-0 bg-white/30 z-50 flex items-center justify-center p-4">
 <div className="w-full max-w-md bg-white rounded-2xl border border-[#E5E7EB] p-6 relative overflow-hidden shadow-2xl">
 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF7A00] via-[#FF9A3C] to-[#A855F7]" />
 <button
 onClick={() => setAuthMode(null)}
 className="absolute top-4 right-4 text-[#64748B] hover:text-[#0F172A] transition-colors text-lg"
 >
 ✕
 </button>

 <div className="text-center mb-6">
 <img src={logoImg} alt="Aspireya Logo" className="h-14 w-auto mx-auto mb-3" />
 <h3 className="font-display text-xl font-bold text-[#0F172A]">
 {authMode === 'login' ? 'Welcome Back to Aspireya' :
 authMode === 'register' ? 'Start Your Career Journey' : 'Reset Your Password'}
 </h3>
 <p className="text-xs text-[#64748B] mt-1">Your AI-powered career platform awaits.</p>
 </div>

 <form onSubmit={handleAuthSubmit} className="space-y-4">
 {authError && (
 <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400">
 {authError}
 </div>
 )}

 {authMode === 'register' && (
 <div>
 <label className="block text-xs text-slate-600 mb-1.5 font-semibold">Full Name</label>
 <div className="relative">
 <User className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
 <input
 type="text"
 required
 placeholder="Jane Doe"
 value={authName}
 onChange={(e) => setAuthName(e.target.value)}
 className="w-full bg-white border border-[#E5E7EB] rounded-xl py-2 pl-10 pr-4 text-sm text-[#0F172A] focus:outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-orange-100 transition-colors"
 />
 </div>
 </div>
 )}

 <div>
 <label className="block text-xs text-slate-600 mb-1.5 font-semibold">Email Address</label>
 <div className="relative">
 <Mail className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
 <input
 type="email"
 required
 placeholder="student@aspireya.edu"
 value={authEmail}
 onChange={(e) => setAuthEmail(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>
 </div>

 <div>
 <label className="block text-xs text-slate-600 mb-1.5 font-semibold">Password</label>
 <div className="relative">
 <Lock className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
 <input
 type="password"
 required
 placeholder="••••••••"
 value={authPassword}
 onChange={(e) => setAuthPassword(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>
 </div>

 {authMode === 'register' && (
 <>
 <div>
 <label className="block text-xs text-slate-600 mb-1.5 font-semibold">Mobile Phone (Optional)</label>
 <div className="relative">
 <Smartphone className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
 <input
 type="tel"
 placeholder="+1 (555) 019-2834"
 value={authPhone}
 onChange={(e) => setAuthPhone(e.target.value)}
 className="w-full bg-white border border-[#E5E7EB] rounded-xl py-2 pl-10 pr-4 text-sm text-[#0F172A] focus:outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-orange-100 transition-colors"
 />
 </div>
 <p className="text-[10px] text-slate-500 mt-1">Used for sending login confirmation SMS alerts.</p>
 </div>

 <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5">
 <p className="text-[10px] font-bold text-purple-600 uppercase tracking-wider">Login Security Notifications</p>

 <label className="flex items-center justify-between cursor-pointer group">
 <span className="text-xs text-slate-600 group-hover:text-slate-800 transition-colors">Email Alert on login</span>
 <input
 type="checkbox"
 checked={authEmailAlerts}
 onChange={(e) => setAuthEmailAlerts(e.target.checked)}
 className="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500 bg-white "
 />
 </label>

 <label className="flex items-center justify-between cursor-pointer group">
 <span className="text-xs text-slate-600 group-hover:text-slate-800 transition-colors">SMS Alert on login</span>
 <input
 type="checkbox"
 checked={authSMSAlerts}
 onChange={(e) => setAuthSMSAlerts(e.target.checked)}
 className="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500 bg-white "
 />
 </label>
 </div>
 </>
 )}

 <button
 type="submit"
 disabled={authLoading}
 className="w-full py-2.5 mt-2 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF9A3C] hover:from-[#e06a00] hover:to-[#FF7A00] text-sm text-slate-900 font-bold transition-all shadow-lg shadow-orange-200 flex items-center justify-center gap-2 hover:scale-[1.01]"
 >
 {authLoading ? (
 <>
 <Loader2 className="w-4 h-4 animate-spin" />
 Please wait...
 </>
 ) : (
 authMode === 'login' ? 'Sign In' :
 authMode === 'register' ? 'Create Account' : 'Set New Password'
 )}
 </button>
 </form>

 <div className="mt-5 pt-4 border-t border-[#E5E7EB] text-center text-xs text-[#64748B] flex flex-col gap-2">
 {authMode === 'login' && (
 <>
 <button onClick={() => setAuthMode('forgot')} className="text-[#FF7A00] font-medium hover:underline">
 Forgot Password?
 </button>
 <p>
 New here?{' '}
 <button onClick={() => setAuthMode('register')} className="text-[#A855F7] font-medium hover:underline">
 Create account
 </button>
 </p>
 </>
 )}
 {authMode === 'register' && (
 <p>
 Already have an account?{' '}
 <button onClick={() => setAuthMode('login')} className="text-[#FF7A00] font-medium hover:underline">
 Sign in
 </button>
 </p>
 )}
 {authMode === 'forgot' && (
 <p>
 Remembered your password?{' '}
 <button onClick={() => setAuthMode('login')} className="text-[#FF7A00] font-medium hover:underline">
 Sign in
 </button>
 </p>
 )}
 </div>
 </div>
 </div>
 )}


 {/* SUCCESSFUL LOGIN SECURITY NOTIFICATION MODAL */}
 {loginNotification && (
 <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-colors duration-300 ${isLightMode ? 'bg-slate-50/40 ' : 'bg-white/80 '}`}>
 <div className="w-full max-w-lg cosmic-glass rounded-2xl border border-slate-200 p-6 md:p-8 relative overflow-hidden shadow-2xl">
 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-600" />

 <button
 onClick={() => setLoginNotification(null)}
 className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 transition-colors"
 >
 ✕
 </button>

 <div className="text-center mb-6">
 <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-500/10">
 <Shield className="w-7 h-7 text-emerald-400" />
 </div>
 <h3 className="font-display text-2xl font-bold text-slate-900">
 Aspireya Security Alert
 </h3>
 <p className="text-sm text-emerald-400 font-medium mt-1">📬 Login Alerts Dispatched Successfully</p>
 <p className="text-xs text-slate-500 mt-1">A real-time notification alert was sent to your registered destinations.</p>
 </div>

 <div className="space-y-4">
 {/* EMAIL ALERT BLOCK */}
 <div className="bg-white border border-slate-200 rounded-xl p-4 relative overflow-hidden">
 <div className="flex items-start gap-3">
 <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
 <Mail className="w-4 h-4 text-purple-400" />
 </div>
 <div className="flex-1 min-w-0">
 <div className="flex items-center justify-between">
 <h4 className="text-sm font-semibold text-slate-900">Email Notification Alert</h4>
 {loginNotification.email?.sent || loginNotification.email?.isGmailApiSuccess ? (
 <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-medium border border-emerald-500/20">Sent</span>
 ) : (
 <span className="text-[10px] bg-red-500/10 text-red-400 px-2 py-0.5 rounded-full font-medium border border-red-500/20">Disabled</span>
 )}
 </div>
 <p className="text-xs text-slate-600 mt-1">
 <strong>To:</strong> {loginNotification.email?.to || user?.email}
 </p>
 <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
 "successfully login with Aspireya" secure receipt email is now delivered.
 </p>

 {/* IF EMAIL SENT VIA GMAIL API SUCCESS */}
 {loginNotification.email?.isGmailApiSuccess && (
 <div className="mt-3 p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
 <p className="text-[10px] text-emerald-300 font-semibold uppercase tracking-wider mb-1">🛡️ Real Inbox Delivery Active</p>
 <p className="text-xs text-slate-600 leading-relaxed">
 This security alert has been dispatched directly to your real inbox (<strong className="text-slate-900">{loginNotification.email?.to}</strong>) via Google's official Gmail Workspace API!
 </p>
 </div>
 )}

 {/* IF GMAIL API PENDING */}
 {loginNotification.email?.isGmailApiPending && (
 <div className="mt-3 p-2.5 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-center gap-2">
 <Loader2 className="w-4 h-4 text-yellow-400 animate-spin shrink-0" />
 <p className="text-xs text-yellow-300">
 Dispatching real email via connected Gmail account...
 </p>
 </div>
 )}

 {/* IF GMAIL API FAIL */}
 {loginNotification.email?.gmailError && (
 <div className="mt-3 p-2.5 bg-red-500/10 border border-red-500/20 rounded-lg">
 <p className="text-[10px] text-red-300 font-semibold uppercase tracking-wider mb-1">❌ Real Inbox Delivery Failed</p>
 <p className="text-xs text-slate-600 mb-1 leading-relaxed">
 Could not dispatch via Gmail API: {loginNotification.email.gmailError}. Falling back to preview.
 </p>
 </div>
 )}

 {/* ETHEREAL DYNAMIC TEST ACCOUNT LINK */}
 {loginNotification.email?.previewUrl && !loginNotification.email?.isGmailApiSuccess && (
 <div className="mt-3 p-2.5 bg-purple-500/10 border border-purple-500/20 rounded-lg">
 <p className="text-[10px] text-purple-300 font-semibold uppercase tracking-wider mb-1">📬 Sandbox Email Delivered</p>
 <p className="text-xs text-slate-600 mb-2 leading-relaxed">
 Since this is a development preview, we sent a real HTML email via our Ethereal sandbox! Click below to view the actual email.
 </p>
 <a
 href={loginNotification.email.previewUrl}
 target="_blank"
 rel="noopener noreferrer"
 className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-semibold underline transition-colors"
 >
 Open Sent Email Preview ↗
 </a>
 </div>
 )}

 {/* IF NO REAL DELIVERY AND IN SANDBOX */}
 {!localStorage.getItem('aspireya_gmail_token') && !user?.smtpSettings && (
 <div className="mt-3 p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg">
 <p className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider mb-1">💡 Receive Alerts on Your Real Email</p>
 <p className="text-xs text-slate-600 leading-relaxed">
 To route these login alerts directly to your personal mailbox, go to your <strong className="text-slate-900">Dashboard → Profile Settings</strong> and connect your Gmail account or custom SMTP server!
 </p>
 </div>
 )}
 </div>
 </div>
 </div>

 {/* SMS ALERT BLOCK */}
 <div className="bg-white border border-slate-200 rounded-xl p-4 relative overflow-hidden">
 <div className="flex items-start gap-3">
 <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
 <Smartphone className="w-4 h-4 text-cyan-400" />
 </div>
 <div className="flex-1 min-w-0">
 <div className="flex items-center justify-between">
 <h4 className="text-sm font-semibold text-slate-900">Mobile SMS Notification</h4>
 {loginNotification.sms?.sent ? (
 <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-medium border border-emerald-500/20 font-sans">Dispatched</span>
 ) : (
 <span className="text-[10px] bg-gray-500/10 text-slate-500 px-2 py-0.5 rounded-full font-medium border border-white/5">Not Configured</span>
 )}
 </div>
 <p className="text-xs text-slate-600 mt-1">
 <strong>To:</strong> {loginNotification.sms?.to || (user?.phone || 'No phone number configured')}
 </p>
 {loginNotification.sms?.sent && (
 <>
 <div className="mt-2 p-2 bg-white/30 border border-white/5 rounded-lg font-mono text-[11px] text-cyan-300">
 {loginNotification.sms.body}
 </div>
 {loginNotification.sms.isSimulation && (
 <p className="text-[10px] text-slate-500 mt-1.5 italic">
 💡 {loginNotification.sms.notice}
 </p>
 )}
 </>
 )}
 {!loginNotification.sms?.sent && (
 <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
 Configure your mobile number in your Account settings to receive instant mobile login notifications.
 </p>
 )}
 </div>
 </div>
 </div>
 </div>

 <div className="mt-6 flex justify-end">
 <button
 onClick={() => setLoginNotification(null)}
 className="px-5 py-2 rounded-lg bg-white hover:bg-white/15 text-xs text-slate-900 font-medium transition-all"
 >
 Dismiss Secure Logs
 </button>
 </div>
 </div>
 </div>
 )}


 {/* COURSE ENROLLMENT MODAL OVERLAY */}
 {enrollingCourseId && (
 <div className="fixed inset-0 bg-white/85 flex items-center justify-center p-4 z-50 overflow-y-auto">
 <div className="w-full max-w-xl cosmic-glass border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 relative animate-float-delayed shadow-2xl">
 <button
 onClick={() => setEnrollingCourseId(null)}
 className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white hover:bg-white text-slate-500 hover:text-slate-900 flex items-center justify-center text-sm transition-colors border border-white/5"
 >
 ✕
 </button>

 <div className="text-center space-y-2">
 <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 flex items-center justify-center mx-auto shadow-lg shadow-purple-500/20">
 <BookOpen className="w-6 h-6 text-slate-900" />
 </div>
 <h2 className="font-display font-bold text-xl md:text-2xl text-slate-900">Course Enrollment Portal</h2>
 <p className="text-xs text-slate-500">
 You are enrolling in: <span className="text-cyan-400 font-semibold font-mono">{courses.find(c => c.id === enrollingCourseId)?.title}</span>
 </p>
 </div>

 <form onSubmit={handleEnrollSubmit} className="space-y-4 text-left">
 <div>
 <label className="block text-[11px] text-slate-600 mb-1.5 font-medium uppercase tracking-wider font-mono">Full Name</label>
 <div className="relative">
 <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
 <input
 type="text"
 required
 placeholder="Enter your full name"
 value={enrollFullName}
 onChange={(e) => setEnrollFullName(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-xs text-slate-900 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <div>
 <label className="block text-[11px] text-slate-600 mb-1.5 font-medium uppercase tracking-wider font-mono">Qualification</label>
 <select
 value={enrollQualification}
 onChange={(e) => setEnrollQualification(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500"
 >
 <option value="High School">High School</option>
 <option value="Undergraduate">Undergraduate</option>
 <option value="Postgraduate">Postgraduate</option>
 <option value="Self-Taught Professional">Self-Taught Professional</option>
 </select>
 </div>

 <div>
 <label className="block text-[11px] text-slate-600 mb-1.5 font-medium uppercase tracking-wider font-mono">Experience Level</label>
 <select
 value={enrollExperienceLevel}
 onChange={(e) => setEnrollExperienceLevel(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500"
 >
 <option value="Beginner">Beginner</option>
 <option value="Intermediate">Intermediate</option>
 <option value="Expert">Expert</option>
 </select>
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <div>
 <label className="block text-[11px] text-slate-600 mb-1.5 font-medium uppercase tracking-wider font-mono">Study Target (per week)</label>
 <select
 value={enrollHoursPerWeek}
 onChange={(e) => setEnrollHoursPerWeek(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500"
 >
 <option value="2-5 hours">2-5 Hours (Casual)</option>
 <option value="5-10 hours">5-10 Hours (Focused)</option>
 <option value="10+ hours">10+ Hours (Immersive)</option>
 </select>
 </div>

 <div>
 <label className="block text-[11px] text-slate-600 mb-1.5 font-medium uppercase tracking-wider font-mono">Learning Goal</label>
 <select
 value={enrollObjective}
 onChange={(e) => setEnrollObjective(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500"
 >
 <option value="Career Transition">Career Transition</option>
 <option value="Skill Upgrading">Skill Upgrading</option>
 <option value="Hobby Project">Hobby Project</option>
 <option value="Academic Exam">Academic Exam</option>
 </select>
 </div>
 </div>

 <div className="pt-2">
 <label className="flex items-start gap-2.5 cursor-pointer">
 <input
 type="checkbox"
 required
 checked={enrollAgreed}
 onChange={(e) => setEnrollAgreed(e.target.checked)}
 className="mt-1 rounded border-slate-200 bg-slate-50 text-purple-600 focus:ring-purple-500"
 />
 <span className="text-[11px] text-slate-500 leading-snug">
 I agree to Aspireya's Academic Honor Code, committing to finish lessons, participate in the developer forums, and uphold integrity throughout my journey.
 </span>
 </label>
 </div>

 <div className="pt-3">
 <button
 type="submit"
 disabled={enrollSubmitting}
 className="w-full py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-xs font-bold text-slate-900 shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer"
 >
 {enrollSubmitting ? (
 <>
 <Loader2 className="w-4 h-4 animate-spin" />
 Securing Node Enrollment...
 </>
 ) : (
 <>
 Secure Enrollment & Initialize Curriculum
 <ArrowRight className="w-3.5 h-3.5" />
 </>
 )}
 </button>
 </div>
 </form>
 </div>
 </div>
 )}


 {/* COURSE WELCOME & ORIENTATION VIDEO MODAL */}
 {enrolledSuccessCourseId && (
 <div className="fixed inset-0 bg-white/90 flex items-center justify-center p-4 z-50 overflow-y-auto">
 <div className="w-full max-w-2xl cosmic-glass border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 relative animate-float shadow-2xl">
 <button
 onClick={() => setEnrolledSuccessCourseId(null)}
 className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white hover:bg-white text-slate-500 hover:text-slate-900 flex items-center justify-center text-sm transition-colors border border-white/5"
 >
 ✕
 </button>

 {/* Title */}
 <div className="text-center space-y-2">
 <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-medium">
 <CheckCircle className="w-4 h-4 text-emerald-400 animate-pulse" />
 <span>Curriculum Enrolled & Calibrated</span>
 </div>
 <h2 className="font-display font-bold text-xl md:text-2xl text-slate-900">
 Welcome to {courses.find(c => c.id === enrolledSuccessCourseId)?.title}
 </h2>
 <p className="text-xs text-slate-500 max-w-md mx-auto">
 We've calibrated your personalized classroom with the details you provided. Watch your custom course introduction video to get started immediately!
 </p>
 </div>

 {/* Main Video Embed */}
 {courses.find(c => c.id === enrolledSuccessCourseId)?.modules?.[0]?.lessons?.[0]?.videoUrl ? (
 <div className="relative aspect-video rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xl">
 <iframe
 className="w-full h-full"
 src={`${courses.find(c => c.id === enrolledSuccessCourseId)?.modules?.[0]?.lessons?.[0]?.videoUrl}?autoplay=1`}
 title="Course Welcome Video"
 frameBorder="0"
 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
 allowFullScreen
 />
 </div>
 ) : (
 <div className="relative aspect-video rounded-xl bg-gradient-to-br from-purple-950/20 to-slate-950/80 border border-slate-200 overflow-hidden shadow-xl flex flex-col items-center justify-center p-6 text-center space-y-2">
 <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
 <BookOpen className="w-6 h-6 text-purple-400" />
 </div>
 <p className="text-sm font-semibold text-slate-900">Interactive Classroom Ready</p>
 <p className="text-xs text-slate-500 max-w-sm">
 We've successfully created your learning path. Navigate to your dashboard or courses tab to begin your training node!
 </p>
 </div>
 )}

 {/* Student Dossier Dashboard */}
 <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-white/5 text-xs">
 <div className="space-y-1">
 <span className="text-[10px] text-slate-500 block font-mono uppercase">STUDENT PROFILE</span>
 <span className="font-bold text-slate-900 block truncate">{enrollFullName || user?.name}</span>
 </div>
 <div className="space-y-1">
 <span className="text-[10px] text-slate-500 block font-mono uppercase">LEVEL</span>
 <span className="font-bold text-cyan-400 block">{enrollExperienceLevel}</span>
 </div>
 <div className="space-y-1">
 <span className="text-[10px] text-slate-500 block font-mono uppercase">STUDY PLAN</span>
 <span className="font-bold text-purple-400 block">{enrollHoursPerWeek}</span>
 </div>
 <div className="space-y-1">
 <span className="text-[10px] text-slate-500 block font-mono uppercase">GOAL TARGET</span>
 <span className="font-bold text-amber-400 block truncate">{enrollObjective}</span>
 </div>
 </div>

 {/* Related Video Suggestions / Extra Orientation Resources */}
 <div className="space-y-3">
 <h4 className="text-xs font-mono uppercase text-slate-600 font-semibold tracking-wider">
 💡 Additional Learning Streams for {courses.find(c => c.id === enrolledSuccessCourseId)?.category}
 </h4>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
 <div className="p-3 rounded-lg bg-slate-50/50 border border-white/5 flex gap-2.5 items-start">
 <div className="w-12 h-12 bg-white rounded-lg flex-shrink-0 flex items-center justify-center border border-slate-200">
 <Play className="w-5 h-5 text-purple-400" />
 </div>
 <div>
 <p className="font-bold text-slate-900 line-clamp-1">Industry Expert Overview</p>
 <p className="text-[10px] text-slate-500 mt-1">A deep-dive tutorial mapping the real-world applications of these concepts.</p>
 </div>
 </div>
 <div className="p-3 rounded-lg bg-slate-50/50 border border-white/5 flex gap-2.5 items-start">
 <div className="w-12 h-12 bg-white rounded-lg flex-shrink-0 flex items-center justify-center border border-slate-200">
 <Sparkles className="w-5 h-5 text-cyan-400" />
 </div>
 <div>
 <p className="font-bold text-slate-900 line-clamp-1">AI Career Roadmap Video</p>
 <p className="text-[10px] text-slate-500 mt-1">Understanding the salary ranges, technical milestones, and industry expectations.</p>
 </div>
 </div>
 </div>
 </div>

 {/* Actions */}
 <div className="flex flex-col sm:flex-row gap-3 pt-2">
 <button
 onClick={() => {
 const courseId = enrolledSuccessCourseId;
 setEnrolledSuccessCourseId(null);
 handleSelectCourse(courseId);
 }}
 className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-xs font-bold text-slate-900 shadow-xl shadow-purple-900/20 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 transform hover:scale-[1.02]"
 >
 🚀 Enter Interactive Classroom & Start Lesson 1
 <ArrowRight className="w-4 h-4" />
 </button>
 </div>
 </div>
 </div>
 )}


 <main className="flex-grow z-10 relative">

 {/* ==================================== */}
 {/* TAB 1: HOME PAGE (LANDING SCENE) */}
 {/* ==================================== */}
 {activeTab === 'home' && !selectedCourse && (
 <div className="w-full">
 {/* HERO HERO SECTION */}
 <section className="max-w-7xl mx-auto px-4 md:px-8 pt-0 pb-16 lg:pt-0 lg:pb-24 grid lg:grid-cols-12 gap-8 lg:items-start items-center relative lg:mt-8">
 <div className="lg:col-span-7 text-left space-y-6">


 {cmsBanner ? (
 <h1 className="font-display font-bold text-4xl md:text-6xl text-[#0F172A] tracking-tight leading-[1.1] select-none">
 {cmsBanner.heroTitle}
 </h1>
 ) : (
 <h1 className="font-display font-bold text-4xl md:text-6xl text-[#0F172A] tracking-tight leading-[1.1] select-none">
 Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#7C3AED]">Future</span> with Aspireya
 </h1>
 )}

 <p className="text-base md:text-lg text-[#64748B] max-w-xl !mt-2">
 {cmsBanner ? cmsBanner.heroSubtitle : "Your complete career intelligence platform — AI mentoring, free courses, scholarships, resume builder, roadmaps, and placement support. All in one place."}
 </p>

 <div className="flex flex-wrap items-center gap-4 !mt-3">
 <button
 onClick={() => setActiveTab('courses')}
 className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF9A3C] hover:from-[#e06a00] hover:to-[#FF7A00] text-sm font-bold text-slate-900 shadow-lg shadow-orange-200 hover:scale-[1.02] transition-all flex items-center gap-2 group cursor-pointer"
 >
 Start Learning Free
 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
 </button>
 <button
 onClick={() => setActiveTab('roadmaps')}
 className="px-6 py-3 rounded-xl bg-white hover:bg-orange-50 border border-[#E5E7EB] text-sm font-semibold text-[#0F172A] transition-all hover:border-orange-200 shadow-sm"
 >
 Explore Roadmaps
 </button>
 </div>

 <div className="flex items-center gap-6 pt-6 border-t border-[#E5E7EB]">
 <div className="flex -space-x-3">
 {[
 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100',
 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'
 ].map((img, idx) => (
 <img key={idx} src={img} alt="Student" className="w-8.5 h-8.5 rounded-full border-2 border-white object-cover" />
 ))}
 </div>
 <div className="text-xs text-[#64748B] text-left">
 <p className="font-semibold text-[#0F172A]">Trusted by 10,000+ students</p>
 <p>🌟 Building careers across India &amp; beyond</p>
 </div>
 </div>
 </div>

 {/* RIGHT SIDE: Career Intelligence Dashboard */}
 <div className="lg:col-span-5 relative flex items-center justify-center min-h-[300px]">
 <Suspense fallback={<div className="min-h-[500px] lg:min-h-[700px] w-full animate-pulse bg-gray-50 rounded-3xl" />}>
 <CareerIntelligenceDashboard />
 </Suspense>
 </div>
 </section>

 {/* STATISTICS STATS SECTION */}
 <section className="bg-white border-y border-[#E5E7EB] relative py-12 z-10">
 <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
 {homeStats.map((stat, i) => (
 <div key={i} className="text-center space-y-1 p-4 rounded-2xl hover:bg-orange-50 transition-all group">
 <div className="flex items-center justify-center mx-auto mb-2 w-10 h-10 rounded-xl bg-orange-50 group-hover:bg-orange-100 transition-all">
 <stat.icon className="w-5 h-5 text-[#FF7A00]" />
 </div>
 <h3 className="font-display font-bold text-3xl md:text-4xl stat-number">{stat.count}</h3>
 <p className="text-xs text-[#64748B]">{stat.label}</p>
 </div>
 ))}
 </div>
 </section>

 {/* CATEGORIES BENTO GRID */}
 <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-10">
 <div className="text-center space-y-2">
 <h2 className="font-display font-bold text-3xl text-[#0F172A]">
 Explore Your <span className="gradient-text">Career Path</span>
 </h2>
 <p className="text-sm text-[#64748B] max-w-md mx-auto">
 Choose a career domain to discover courses, roadmaps, and guidance tailored for your goals.
 </p>
 </div>

 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
 {homeCategories.length > 0 ? homeCategories.map((cat, i) => {
 const Icon = cat.icon as React.ElementType;
 return (
 <div
 key={i}
 onClick={() => {
 setCategoryFilter(cat.name);
 setActiveTab('courses');
 }}
 className={`p-6 rounded-2xl bg-gradient-to-br ${cat.gradient} border border-slate-200 text-left cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 group shadow-md hover:shadow-xl`}
 >
 <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4 group-hover:bg-white/30 transition-all">
 <Icon className="w-5 h-5 text-slate-900" />
 </div>
 <h3 className="font-display font-bold text-base text-slate-900 mb-1.5">{cat.name}</h3>
 <p className="text-xs text-slate-900/80 leading-relaxed">{cat.desc}</p>
 <div className="flex items-center gap-1.5 mt-4 text-[11px] text-slate-900 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
 <span>Explore Courses</span>
 <ArrowRight className="w-3.5 h-3.5" />
 </div>
 </div>
 );
 }) : (
 <div className="sm:col-span-2 lg:col-span-3 rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center text-sm text-[#64748B] shadow-sm">
 Career category data will appear here once your CMS content is published.
 </div>
 )}
 </div>
 </section>

 {/* CALL TO ACTION ACCENT */}
 <section className="max-w-5xl mx-auto px-4 py-12">
 <div className="rounded-2xl bg-gradient-to-r from-[#FF7A00] to-[#A855F7] border border-orange-200 p-8 md:p-12 relative overflow-hidden text-center space-y-6 shadow-xl">
 <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=60 height=60 viewBox=0 0 60 60 xmlns=http://www.w3.org/2000/svg%3E%3Cg fill=none fill-rule=evenodd%3E%3Cg fill=%23ffffff opacity=0.05%3E%3Ccircle cx=30 cy=30 r=1.5/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] pointer-events-none" />
 <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-900">Accelerate Your Career Today</h2>
 <p className="text-sm text-slate-900/80 max-w-xl mx-auto">
 Join thousands of students using Aspireya's AI-powered career platform — free courses, scholarships, personalized roadmaps, and expert mentoring.
 </p>
 <div className="flex justify-center gap-4 relative z-10">
 <button
 onClick={() => setAuthMode('register')}
 className="px-6 py-2.5 rounded-lg bg-white text-[#FF7A00] font-bold text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer"
 >
 Create Free Account
 </button>
 <button
 onClick={() => setActiveTab('about')}
 className="px-6 py-2.5 rounded-lg bg-white hover:bg-white text-sm text-slate-900 font-medium border border-slate-200 transition-colors cursor-pointer"
 >
 Learn More
 </button>
 </div>
 </div>
 </section>
 </div>
 )}


 {/* ==================================== */}
 {/* TAB 2: FREE COURSES CATALOG & VIEW */}
 {/* ==================================== */}
 {activeTab === 'courses' && !selectedCourse && (
 <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8">
 <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
 <div>
 <h1 className="font-display font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#a855f7]">Free Guided Courses</h1>
 <p className="text-xs text-slate-500 mt-1">Open-source curriculum structured for immediate career impact.</p>
 </div>

 {/* Filtering Controls */}
 <div className="flex flex-wrap items-center gap-3">
 <div className="relative">
 <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
 <input
 type="text"
 placeholder="Search courses..."
 value={searchQuery}
 onChange={(e) => setSearchQuery(e.target.value)}
 className="bg-white border border-slate-200 rounded-lg py-1.5 pl-9 pr-4 text-xs text-slate-800 focus:outline-none focus:border-purple-500 w-[180px] md:w-[240px] shadow-sm"
 />
 </div>

 <div className="flex items-center gap-1.5">
 <Filter className="w-3.5 h-3.5 text-slate-500" />
 <select
 value={difficultyFilter}
 onChange={(e: any) => setDifficultyFilter(e.target.value)}
 className="bg-white border border-slate-200 rounded-lg py-1.5 px-2.5 text-xs text-slate-800 focus:outline-none shadow-sm"
 >
 <option value="All">All Levels</option>
 <option value="Easy">Easy</option>
 <option value="Medium">Medium</option>
 <option value="Hard">Hard</option>
 </select>
 </div>

 <select
 value={categoryFilter}
 onChange={(e) => setCategoryFilter(e.target.value)}
 className="bg-white border border-slate-200 rounded-lg py-1.5 px-2.5 text-xs text-slate-800 focus:outline-none shadow-sm"
 >
 <option value="All">All Categories</option>
 <option value="Prompt Engineering">Prompt Engineering</option>
 <option value="System Design">System Design</option>
 <option value="Web Development">Web Development</option>
 <option value="Artificial Intelligence">Artificial Intelligence</option>
 </select>
 </div>
 </div>

 {cmsError && (
 <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
 {cmsError}
 </div>
 )}

 {/* Course cards grid */}
 {cmsLoading && courses.length === 0 ? (
 <div className="text-center py-16 space-y-2">
 <Loader2 className="w-6 h-6 mx-auto animate-spin text-purple-600" />
 <p className="text-sm text-slate-500 ">Loading live Strapi course content...</p>
 </div>
 ) : filteredCourses.length === 0 ? (
 <div className="text-center py-16 space-y-2">
 <p className="text-sm text-slate-500 ">No courses match your selected search queries.</p>
 <button
 onClick={() => { setSearchQuery(''); setDifficultyFilter('All'); setCategoryFilter('All'); }}
 className="text-xs text-purple-600 hover:underline"
 >
 Clear search filters
 </button>
 </div>
 ) : (
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
 {filteredCourses.map((c) => (
 <div
 key={c.id}
 className="career-card overflow-hidden flex flex-col hover:border-orange-200 group text-left"
 >
 <div className="relative h-44 overflow-hidden rounded-t-[20px]">
 <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
 <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />
 <div className={`absolute top-3 right-3 text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${
 c.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
 c.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-red-100 text-red-700 border border-red-200'
 }`}>
 {c.difficulty}
 </div>
 </div>

 <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
 <div className="space-y-1.5">
 <span className="text-[10px] text-[#FF7A00] uppercase tracking-widest font-bold">{c.category}</span>
 <h3 className="font-display font-bold text-base text-[#0F172A] leading-snug group-hover:text-[#FF7A00] transition-colors line-clamp-2">{c.title}</h3>
 <p className="text-xs text-[#64748B] line-clamp-2">{c.description}</p>
 </div>

 <div className="space-y-3 pt-2">
 <div className="flex items-center justify-between text-[11px] text-[#64748B] font-mono">
 <span className="flex items-center gap-1">
 <BookOpen className="w-3.5 h-3.5" />
 {c.duration}
 </span>
 <span className="flex items-center gap-1">
 <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
 {c.rating}
 </span>
 </div>

 <div className="flex items-center justify-between pt-3 border-t border-[#E5E7EB]">
 <button
 onClick={() => handleBookmarkCourse(c.id)}
 className="p-1.5 rounded-lg bg-gray-50 text-[#64748B] hover:text-[#FF7A00] hover:bg-orange-50 transition-colors"
 title="Add to Wishlist"
 >
 <BookMarked className="w-4 h-4" />
 </button>

 <button
 onClick={() => handleCourseClick(c.id)}
 className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1 cursor-pointer ${
 user?.enrolledCourses?.includes(c.id)
 ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-900'
 : 'bg-gradient-to-r from-[#FF7A00] to-[#FF9A3C] hover:from-[#e06a00] hover:to-[#FF7A00] text-slate-900 shadow-orange-200'
 }`}
 >
 {user?.enrolledCourses?.includes(c.id) ? 'Continue Learning' : 'Enroll Free'}
 <ArrowRight className="w-3.5 h-3.5" />
 </button>
 </div>
 </div>
 </div>
 </div>
 ))}
 </div>
 )}
 </div>
 )}


 {/* ==================================== */}
 {/* TAB 2.1: COURSE PLAYROOM & PLAYROOM */}
 {/* ==================================== */}
 {selectedCourse && (
 <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col lg:grid lg:grid-cols-12 gap-8 text-left">

 {/* Header section */}
 <div className="lg:col-span-12 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4">
 <div className="space-y-1">
 <button
 onClick={() => setSelectedCourse(null)}
 className="inline-flex items-center gap-1 text-xs text-[#FF7A00] hover:underline mb-2"
 >
 <ArrowLeft className="w-3.5 h-3.5" />
 Back to Courses
 </button>
 <h1 className="font-display font-bold text-2xl text-[#0F172A]">{selectedCourse.title}</h1>
 <p className="text-xs text-[#64748B]">Instructor: {selectedCourse.instructor}</p>
 </div>

 {/* Progress counter */}
 {user && (
 <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-white/5">
 <div className="text-right">
 <span className="text-[10px] text-slate-500 block font-mono">LEARNING STATUS</span>
 <span className="text-xs text-slate-900 font-bold">
 {(user.completedLessons || []).length} Modules completed
 </span>
 </div>
 <div className="w-10 h-10 rounded-full bg-purple-600/20 flex items-center justify-center border border-purple-500/20 text-purple-400 font-bold text-sm">
 {Math.min(100, Math.round(((user.completedLessons || []).length / 5) * 100))}%
 </div>
 </div>
 )}
 </div>

 {/* Side syllabus tree (col-span-4) */}
 <div className="lg:col-span-4 space-y-4">
 <h3 className="font-display font-bold text-sm text-slate-600 tracking-wider">SYLLABUS TREE</h3>
 <div className="space-y-3">
 {selectedCourse.modules.map((m, mIdx) => (
 <div key={m.id} className="rounded-xl bg-slate-50/50 border border-white/5 overflow-hidden">
 <div className="bg-white px-4 py-2 text-xs font-bold text-slate-600 border-b border-white/5">
 Chapter {mIdx + 1}: {m.title}
 </div>
 <div className="p-2 space-y-1">
 {m.lessons.map(l => {
 const isCompleted = user?.completedLessons.includes(l.id);
 const isActive = activeLessonId === l.id;
 return (
 <button
 key={l.id}
 onClick={() => { setActiveLessonId(l.id); setCompletedQuizAnswers({}); setQuizScore(null); }}
 className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${isActive ? 'bg-purple-600 text-slate-900 font-semibold' : 'text-slate-500 hover:bg-white hover:text-slate-900'
 }`}
 >
 <span className="truncate pr-2">{l.title}</span>
 <span className="flex items-center gap-1 text-[10px] font-mono whitespace-nowrap">
 {l.duration}
 {isCompleted && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
 </span>
 </button>
 );
 })}
 </div>
 </div>
 ))}
 </div>

 {/* Projects card */}
 <div className="p-4 rounded-xl bg-gradient-to-tr from-cyan-950/40 via-slate-50 to-indigo-950/20 border border-cyan-500/20 space-y-3">
 <h4 className="font-display font-bold text-xs text-cyan-400 tracking-wider flex items-center gap-1">
 <Award className="w-4 h-4" />
 AUTHENTICATED PROJECT CHALLENGE
 </h4>
 <p className="text-[11px] text-slate-600">
 Complete these engineering assets to claim your badge validation credentials.
 </p>
 <ul className="text-[11px] text-cyan-300 font-mono space-y-1 list-disc list-inside">
 {selectedCourse.projects.map((p, i) => (
 <li key={i}>{p}</li>
 ))}
 </ul>
 </div>
 </div>

 {/* active lesson playground (col-span-8) */}
 <div className="lg:col-span-8 space-y-6">
 {(() => {
 const activeLesson = selectedCourse.modules
 .flatMap(m => m.lessons)
 .find(l => l.id === activeLessonId);

 if (!activeLesson) {
 return <p className="text-slate-500 text-sm">Select a lesson node from the sidebar syllabus.</p>;
 }

 const isCompleted = user?.completedLessons.includes(activeLesson.id);

 return (
 <div className="space-y-6">
 {/* VIDEO CONTAINER EMULATOR */}
 <div className="relative aspect-video rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col items-center justify-center group shadow-2xl">
 {playingLessonId === activeLesson.id ? (
 activeLesson.videoUrl ? (
 <iframe
 className="w-full h-full"
 src={`${activeLesson.videoUrl}?autoplay=1`}
 title={activeLesson.title}
 frameBorder="0"
 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
 allowFullScreen
 />
 ) : (
 <div className="flex flex-col items-center justify-center h-full text-center space-y-2 p-6">
 <p className="text-sm font-semibold text-slate-900">No video tutorial available for this lesson.</p>
 <p className="text-xs text-slate-500">Please review the written instructional logs below.</p>
 </div>
 )
 ) : (
 <>
 <div className="absolute inset-0 bg-gradient-to-tr from-purple-950/40 to-slate-950 pointer-events-none" />
 <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
 <span className="text-[10px] bg-purple-600 text-slate-900 font-mono uppercase font-bold px-2.5 py-1 rounded-full">
 VIDEO DEMO INCLUDED
 </span>
 <span className="text-[10px] bg-white/60 text-slate-600 font-mono px-2 py-0.5 rounded-full">
 {activeLesson.duration}
 </span>
 </div>

 {/* Interactive play trigger */}
 <div
 onClick={() => setPlayingLessonId(activeLesson.id)}
 className="text-center space-y-3 z-10 p-6 cursor-pointer"
 >
 <div className="w-16 h-16 rounded-full bg-purple-600 hover:bg-purple-500 text-slate-900 flex items-center justify-center mx-auto shadow-2xl hover:scale-105 transition-all">
 <Play className="w-7 h-7 fill-current ml-1" />
 </div>
 <p className="font-display font-medium text-sm text-slate-900">Stream Lesson Demonstration</p>
 <p className="text-[11px] text-slate-500">Step-by-step interactive screen-share guide</p>
 </div>

 {/* Video shadow blur overlay */}
 <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
 <button className="px-3 py-1 bg-white hover:bg-white border border-white/5 rounded-lg text-[10px] text-slate-600">
 CC (En)
 </button>
 <button className="px-3 py-1 bg-white hover:bg-white border border-white/5 rounded-lg text-[10px] text-slate-600">
 1080p
 </button>
 </div>
 </>
 )}
 </div>

 {/* WRITTEN LESSON CONTENT AND MARKDOWN */}
 <div className="p-6 rounded-2xl cosmic-glass border border-slate-200 space-y-6">
 <div className="border-b border-white/5 pb-4">
 <h2 className="font-display font-bold text-xl text-slate-900">{activeLesson.title}</h2>
 <p className="text-xs text-slate-500 mt-1">Guided instructional curriculum logs</p>
 </div>

 {/* Simulated rich markdown */}
 <div className="prose prose-invert max-w-none text-xs text-slate-600 leading-relaxed whitespace-pre-line font-sans">
 {activeLesson.content}
 </div>

 {/* QUIZ DRAWER IF AVAILABLE */}
 {activeLesson.quiz && activeLesson.quiz.length > 0 && (
 <div className="mt-8 pt-6 border-t border-white/5 space-y-6">
 <h4 className="font-display font-bold text-sm text-slate-900 flex items-center gap-1.5">
 <HelpCircle className="w-4 h-4 text-purple-400" />
 Lesson Quiz Retention Checklist
 </h4>

 <div className="space-y-4">
 {activeLesson.quiz.map((q, qIdx) => (
 <div key={q.id} className="p-4 bg-white rounded-xl border border-white/5 space-y-3">
 <p className="text-xs font-semibold text-slate-900">
 {qIdx + 1}. {q.question}
 </p>
 <div className="grid gap-2">
 {q.options.map((opt, optIdx) => {
 const isSelected = completedQuizAnswers[q.id] === optIdx;
 return (
 <button
 key={optIdx}
 onClick={() => handleSelectQuizOption(q.id, optIdx)}
 className={`w-full text-left p-2.5 rounded-lg text-xs transition-all ${isSelected
 ? 'bg-purple-600/30 text-purple-300 border border-purple-500'
 : 'bg-slate-50 text-slate-500 border border-white/5 hover:border-slate-200 hover:text-slate-900'
 }`}
 >
 {opt}
 </button>
 );
 })}
 </div>
 </div>
 ))}
 </div>

 <div className="flex items-center gap-4">
 <button
 onClick={() => handleSubmitQuiz(activeLesson)}
 className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-slate-900"
 >
 Submit Quiz Answers
 </button>
 {quizScore !== null && (
 <span className="text-xs text-cyan-400 font-mono font-bold">
 Score: {quizScore} / {activeLesson.quiz.length} Correct
 </span>
 )}
 </div>
 </div>
 )}

 {/* COMPLETE LESSON BUTTON */}
 <div className="pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
 <div className="text-left">
 <p className="text-[10px] text-slate-500">NEXT NODE</p>
 <p className="text-xs font-semibold text-slate-900">Continue journey track</p>
 </div>

 <div className="flex items-center gap-3">
 {isCompleted ? (
 <span className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-medium flex items-center gap-1">
 <CheckCircle className="w-4 h-4" /> Completed (+50 XP Earned)
 </span>
 ) : (
 <button
 onClick={() => handleLessonComplete(selectedCourse.id, activeLesson.id)}
 className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-xs font-bold text-slate-900 shadow-lg shadow-purple-900/20 flex items-center gap-1 cursor-pointer"
 >
 Mark Lesson Completed
 <Check className="w-4 h-4" />
 </button>
 )}
 </div>
 </div>
 </div>
 </div>
 );
 })()}
 </div>
 </div>
 )}


 {/* ==================================== */}
 {/* TAB 3: LEARNING ROADMAPS */}
 {/* ==================================== */}
 {activeTab === 'roadmaps' && (
 <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 space-y-8 text-left">
 <div className="border-b border-slate-200 pb-4">
 <h1 className="font-display font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#a855f7]">Guided Learning Roadmaps</h1>
 <p className="text-xs text-slate-500 mt-1">Structured maps with progressive step verification.</p>
 </div>

 {cmsError && (
 <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
 {cmsError}
 </div>
 )}

 {cmsLoading && roadmaps.length === 0 ? (
 <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-500 shadow-sm">
 <Loader2 className="w-6 h-6 mx-auto mb-3 animate-spin text-purple-600" />
 Loading live Strapi roadmaps...
 </div>
 ) : roadmaps.length === 0 ? (
 <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-500 shadow-sm">
 No roadmaps are currently published in Strapi.
 </div>
 ) : (
 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
 {roadmaps.map(rm => (
 <div key={rm.id} className="rounded-xl bg-white border border-slate-200 p-5 space-y-4 hover:border-purple-300 transition-colors shadow-lg">
 <div className="flex items-center justify-between">
 <span className="text-[10px] text-cyan-600 font-mono font-bold uppercase tracking-wider">{rm.category}</span>
 <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
 {rm.steps.length} Milestones
 </span>
 </div>

 <h3 className="font-display font-bold text-base text-slate-800 ">{rm.title}</h3>
 <p className="text-xs text-slate-600 leading-relaxed">{rm.description}</p>

 <div className="space-y-3 pt-3">
 <span className="text-[10px] text-slate-500 font-bold block">CONSTRUCT NODES:</span>
 <div className="space-y-2">
 {rm.steps.map((step, idx) => (
 <div key={step.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2.5">
 <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step.status === 'completed' ? 'bg-emerald-100 text-emerald-600 border border-emerald-200' :
 step.status === 'unlocked' ? 'bg-purple-100 text-purple-600 border border-purple-200' : 'bg-slate-200 text-slate-500 '
 }`}>
 {idx + 1}
 </div>
 <div className="flex-grow">
 <p className="text-xs font-semibold text-slate-800 ">{step.title}</p>
 <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{step.description}</p>
 </div>
 </div>
 ))}
 </div>
 </div>

 <button
 onClick={() => {
 // Navigate to course list focusing on this sector
 setCategoryFilter(rm.category);
 setActiveTab('courses');
 triggerToast(`Filtered courses to: ${rm.category}`, 'info');
 }}
 className="w-full py-2 rounded-lg bg-purple-100 hover:bg-purple-200 border border-purple-200 text-xs font-bold text-purple-700 transition-all flex items-center justify-center gap-1"
 >
 Load Associated Core Courses
 <ArrowRight className="w-3.5 h-3.5" />
 </button>
 </div>
 ))}
 </div>
 )}
 </div>
 )}


 {/* ==================================== */}
 {/* TAB 4: AI MENTOR CHATBOT */}
 {/* ==================================== */}
 {activeTab === 'mentor' && (
 <div className="max-w-4xl mx-auto px-4 md:px-8 py-10 text-left">
 <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col h-[70vh] shadow-xl relative">
 <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-400 to-indigo-600" />

 {/* Chat Header */}
 <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
 <div className="flex items-center gap-2.5">
 <img src={logoImg} alt="Aspireya Logo" className="h-8 w-auto bg-white/90 rounded p-1 shadow-sm" />
 <div>
 <h3 className="font-display font-semibold text-sm text-slate-800 ">Aspireya AI Neural Mentor</h3>
 <p className="text-[10px] text-cyan-600 font-mono">Powered by server-side Gemini-3.5-Flash</p>
 </div>
 </div>

 <button
 onClick={() => setChatHistory([
 { role: 'model', content: "Node reset. Ask me any technology or algorithmic stack challenge!" }
 ])}
 className="px-3 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-[10px] text-slate-600 font-medium transition-colors cursor-pointer"
 >
 Clear Node
 </button>
 </div>

 {/* Suggestions rails */}
 <div className="p-2.5 bg-slate-100 border-b border-slate-200 flex gap-1.5 overflow-x-auto scrollbar-none">
 {[
 { text: 'Explain Backpropagation simply', prompt: 'Please explain backpropagation inside neural networks simply using small analogies.' },
 { text: 'Help me plan fullstack structure', prompt: 'I want to build a fullstack SaaS. How should I structure my react client and node express server-side APIs?' },
 { text: 'Explain microservice replica synchrony', prompt: 'Explain how database master-slave replication sync latency occurs and how to measure it.' },
 { text: 'Review my resume', prompt: 'Provide a structured feedback checklist on how to format an elite software engineering resume with metrics.' }
 ].map((sug, i) => (
 <button
 key={i}
 onClick={() => {
 setMentorInput(sug.prompt);
 }}
 className="px-3 py-1 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-[10px] text-slate-600 font-mono whitespace-nowrap transition-all shadow-sm cursor-pointer"
 >
 {sug.text}
 </button>
 ))}
 </div>

 {/* Chat Message Scroll */}
 <div className="flex-grow p-4 overflow-y-auto space-y-4">
 {chatHistory.map((msg, i) => (
 <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
 <div className={`max-w-[85%] rounded-xl px-4 py-3 text-xs leading-relaxed shadow-sm ${msg.role === 'user'
 ? 'bg-purple-600 text-slate-900 font-medium shadow-purple-900/20'
 : 'bg-slate-50 border border-slate-200 text-slate-700 font-sans'
 }`}>
 <p className={`text-[9px] font-mono uppercase tracking-wider mb-1 font-bold ${msg.role === 'user' ? 'text-purple-200' : 'text-cyan-600'}`}>
 {msg.role === 'user' ? 'Student' : 'AI Mentor'}
 </p>
 <div className="whitespace-pre-line font-sans text-xs">
 {msg.content}
 </div>
 </div>
 </div>
 ))}

 {chatLoading && (
 <div className="flex justify-start">
 <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-500 flex items-center gap-2 shadow-sm">
 <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-600" />
 Interfacing with neural model...
 </div>
 </div>
 )}
 </div>

 {/* Chat Input form */}
 <form onSubmit={handleSendMessage} className="p-3 bg-slate-50 border-t border-slate-200 flex gap-2 rounded-b-2xl">
 <input
 type="text"
 placeholder="Ask advice on system design, react architectures, interview prep..."
 value={mentorInput}
 onChange={(e) => setMentorInput(e.target.value)}
 className="flex-grow bg-white border border-slate-300 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 shadow-sm"
 />
 <button
 type="submit"
 disabled={chatLoading}
 className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-slate-900 flex items-center justify-center transition-all cursor-pointer shadow-sm"
 >
 <Send className="w-4 h-4" />
 </button>
 </form>
 </div>
 </div>
 )}


 {/* ==================================== */}
 {/* TAB 5: SCHOLARSHIP HUB SECTION */}
 {/* ==================================== */}
 {activeTab === 'scholarship' && (
 <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 text-left space-y-10">
 {/* Header / Hero */}
 <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
 <div>
 <span className="text-[10px] text-purple-600 uppercase tracking-widest font-mono font-bold">Financial Node</span>
 <h1 className="font-display font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#a855f7] mt-1">Aspireya Scholarship Hub</h1>
 <p className="text-xs text-slate-600 mt-1">
 Browse category-wise state and central scholarships. Follow step-by-step form filling guides or choose expert assisted submission.
 </p>
 </div>

 <div className="flex flex-wrap items-center gap-3">
 <div className="px-4 py-2 bg-purple-50 border border-purple-200 rounded-xl flex items-center gap-2 shadow-sm">
 <Shield className="w-4 h-4 text-purple-600" />
 <div>
 <p className="text-[10px] text-purple-600 font-mono font-semibold">ASSISTANCE FEES</p>
 <p className="text-xs font-bold text-purple-900">₹100 - ₹150 Only</p>
 </div>
 </div>
 <div className="px-4 py-2 bg-cyan-50 border border-cyan-200 rounded-xl flex items-center gap-2 shadow-sm">
 <CheckCircle className="w-4 h-4 text-cyan-600" />
 <div>
 <p className="text-[10px] text-cyan-600 font-mono font-semibold">VERIFIED PLATFORMS</p>
 <p className="text-xs font-bold text-cyan-900">MahaDBT & NSP</p>
 </div>
 </div>
 </div>
 </div>

 {/* Interactive Step-by-Step Form Filling Timeline */}
 <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 relative overflow-hidden">
 <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl -z-10" />
 <div>
 <span className="text-[10px] text-cyan-600 font-mono uppercase tracking-widest">Self-Guided Blueprint</span>
 <h2 className="font-display font-bold text-xl text-slate-800 mt-0.5">Interactive Scholarship Application Process</h2>
 <p className="text-xs text-slate-500 mt-1">Click on each phase to explore detail-oriented execution steps, required verification nodes, and pro tips to prevent clerk rejection.</p>
 </div>

 {/* Steps Horizonal/Vertical Stepper */}
 <div className="grid lg:grid-cols-12 gap-8">
 {/* Steps selection list (col-span-4) */}
 <div className="lg:col-span-4 space-y-3">
 {STEP_PROCESS.map((s) => (
 <button
 key={s.step}
 onClick={() => setSelectedStepIndex(s.step)}
 className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${selectedStepIndex === s.step
 ? 'bg-purple-100 border-purple-200 text-purple-900 shadow-sm font-bold'
 : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800'
 }`}
 >
 <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${selectedStepIndex === s.step ? 'bg-purple-500 text-slate-900' : 'bg-slate-100 text-slate-500'
 }`}>
 {s.step}
 </div>
 <div className="space-y-1">
 <p className="text-xs font-bold leading-none">{s.title}</p>
 <p className="text-[10px] text-slate-500 line-clamp-1">{s.description}</p>
 </div>
 </button>
 ))}
 </div>

 {/* Selected Step Detail Display (col-span-8) */}
 <div className="lg:col-span-8 bg-slate-100 border border-slate-200 rounded-xl p-5 md:p-6 flex flex-col justify-between space-y-4">
 {(() => {
 const activeStepData = STEP_PROCESS.find(s => s.step === selectedStepIndex) || STEP_PROCESS[0];
 return (
 <>
 <div className="space-y-4 text-left">
 <div className="flex items-center justify-between border-b border-slate-200 pb-2">
 <span className="text-[10px] text-purple-600 font-mono uppercase tracking-widest font-semibold">Phase 0{activeStepData.step} Details</span>
 <span className="text-[10px] text-slate-500 font-mono">Charges: ₹0 (Self-Filling)</span>
 </div>

 <h3 className="font-display font-bold text-lg text-slate-800 ">{activeStepData.title}</h3>
 <p className="text-xs text-slate-600 leading-relaxed">{activeStepData.description}</p>

 <div className="space-y-2 bg-white p-4 rounded-lg border border-slate-200 ">
 <h4 className="text-xs font-bold text-purple-600 uppercase tracking-wider">Required Actions:</h4>
 <ul className="space-y-1.5">
 {activeStepData.details.map((detail, idx) => (
 <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
 <span className="text-purple-500 font-bold shrink-0">•</span>
 <span>{detail}</span>
 </li>
 ))}
 </ul>
 </div>
 </div>

 <div className="pt-3 border-t border-slate-200 flex items-start gap-2.5 bg-cyan-50 p-3 rounded-lg border border-cyan-100 text-left">
 <HelpCircle className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
 <div>
 <span className="text-[10px] font-bold text-cyan-600 font-mono uppercase tracking-wider">PRO-TIP (AVOID REJECTION):</span>
 <p className="text-xs text-slate-600 mt-0.5">{activeStepData.tips}</p>
 </div>
 </div>
 </>
 );
 })()}
 </div>
 </div>
 </div>

 {/* Main Scholarship catalog & search */}
 <div className="space-y-6">
 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
 <div>
 <h2 className="font-display font-bold text-2xl text-slate-800 ">State & Central Schemes Database</h2>
 <p className="text-xs text-slate-500 mt-1">Filter by candidate category or search for specific programs.</p>
 </div>

 {/* Search Bar */}
 <div className="relative w-full md:w-80">
 <input
 type="text"
 placeholder="Search schemes, platforms, benefits..."
 value={schSearchQuery}
 onChange={(e) => setSchSearchQuery(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors shadow-sm"
 />
 <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
 </div>
 </div>

 {/* Category Filter Tabs */}
 <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
 {['All', 'OBC', 'SC', 'ST', 'EBC', 'Minority', 'Girls'].map((cat) => (
 <button
 key={cat}
 onClick={() => setSelectedSchCategory(cat)}
 className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer ${selectedSchCategory === cat
 ? 'bg-purple-600 border-purple-500 text-slate-900 shadow-sm'
 : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
 }`}
 >
 {cat === 'All' ? 'All Categories' : cat}
 </button>
 ))}
 </div>

 {cmsError && (
 <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
 {cmsError}
 </div>
 )}

 {/* Schemes Grid */}
 {(() => {
 if (cmsLoading && scholarships.length === 0) {
 return (
 <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-center text-sm text-slate-500 ">
 <Loader2 className="w-6 h-6 mx-auto mb-3 animate-spin text-purple-600" />
 Loading live Strapi scholarship content...
 </div>
 );
 }

 const filtered = scholarships.filter((s) => {
 const matchesCategory = selectedSchCategory === 'All' || s.category === selectedSchCategory;
 const matchesSearch = s.title.toLowerCase().includes(schSearchQuery.toLowerCase()) ||
 s.department.toLowerCase().includes(schSearchQuery.toLowerCase()) ||
 s.platform.toLowerCase().includes(schSearchQuery.toLowerCase()) ||
 s.benefits.toLowerCase().includes(schSearchQuery.toLowerCase());
 return matchesCategory && matchesSearch;
 });

 if (filtered.length === 0) {
 return (
 <div className="text-center py-12 bg-slate-50 border border-slate-200 rounded-2xl">
 <p className="text-sm text-slate-500 ">No scholarship programs matched your current criteria.</p>
 <button onClick={() => { setSelectedSchCategory('All'); setSchSearchQuery(''); }} className="text-xs text-purple-600 underline mt-2 hover:text-purple-700">
 Reset Filters
 </button>
 </div>
 );
 }

 return (
 <div className="grid md:grid-cols-2 gap-6 text-left">
 {filtered.map((sch) => (
 <div key={sch.id} className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between space-y-5 relative hover:border-purple-300 transition-all shadow-sm hover:shadow-md">
 <div className="space-y-4">
 {/* Card tags */}
 <div className="flex items-center justify-between gap-2">
 <span className="text-[10px] text-cyan-700 font-mono bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 rounded-full font-bold">
 {sch.platform}
 </span>
 <span className="text-[10px] text-purple-700 font-mono bg-purple-50 border border-purple-200 px-2.5 py-0.5 rounded-full font-bold">
 Category: {sch.category}
 </span>
 </div>

 {/* Titles */}
 <div className="space-y-1 text-left">
 <h3 className="font-display font-bold text-base text-slate-800 line-clamp-1">{sch.title}</h3>
 <p className="text-[11px] text-slate-500 ">{sch.department}</p>
 </div>

 {/* Key info indicators */}
 <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200 ">
 <div>
 <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Income Cap</p>
 <p className="font-bold text-slate-800 mt-0.5">{sch.incomeLimit}</p>
 </div>
 <div>
 <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Eligibility</p>
 <p className="font-semibold text-slate-700 mt-0.5 line-clamp-2">{sch.eligibility}</p>
 </div>
 </div>

 {/* Benefits info block */}
 <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
 <Award className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
 <div>
 <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">Key Reimbursement Benefit</p>
 <p className="text-xs text-slate-700 mt-0.5">{sch.benefits}</p>
 </div>
 </div>

 {/* Expandable required documents list */}
 <div className="space-y-2">
 <button
 onClick={() => setExpandedSchId(expandedSchId === sch.id ? null : sch.id)}
 className="text-xs text-purple-600 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
 >
 <FileText className="w-3.5 h-3.5" />
 {expandedSchId === sch.id ? 'Hide Required Documents' : 'View Required Documents Checklist'}
 <ChevronDown className={`w-3 h-3 transition-transform ${expandedSchId === sch.id ? 'rotate-180' : ''}`} />
 </button>

 {expandedSchId === sch.id && (
 <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
 <p className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Required Upload Files:</p>
 <ul className="space-y-1.5">
 {sch.requiredDocuments.map((doc, idx) => (
 <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
 <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
 <span>{doc}</span>
 </li>
 ))}
 </ul>
 </div>
 )}
 </div>
 </div>

 {/* Card actions */}
 <div className="grid grid-cols-2 gap-3 pt-2">
 <a
 href={sch.portalUrl}
 target="_blank"
 rel="noopener noreferrer"
 className="py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs text-slate-700 font-bold transition-all flex items-center justify-center gap-1 cursor-pointer text-center shadow-sm"
 >
 Go to Portal
 <ArrowRight className="w-3.5 h-3.5 text-slate-500 " />
 </a>

 {sch.enableAssistance !== false && (
 <button
 onClick={() => {
 setSchSelectedForAssistance(sch);
 setSchBookingName(user?.name || '');
 setSchBookingEmail(user?.email || '');
 setSchBookingPhone(user?.phone || '');
 setSchBookingSuccess(null);
 // Scroll smoothly to the booking form
 const el = document.getElementById('assisted-filling-section');
 if (el) el.scrollIntoView({ behavior: 'smooth' });
 }}
 className="py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs text-slate-900 font-bold transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
 >
 Assisted Filling
 <Sparkles className="w-3.5 h-3.5 text-amber-300" />
 </button>
 )}
 </div>
 </div>
 ))}
 </div>
 );
 })()}
 </div>

 {/* Assisted Form Filling Interactive Section / Card */}
 <div id="assisted-filling-section" className="grid lg:grid-cols-12 gap-8 bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 relative overflow-hidden">
 <div className="absolute top-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl -z-10" />

 {/* Informational column (col-span-5) */}
 <div className="lg:col-span-5 space-y-6 text-left">
 <div>
 <span className="text-[10px] text-purple-600 font-mono uppercase tracking-widest font-bold">Secure Professional Service</span>
 <h2 className="font-display font-bold text-2xl text-slate-800 mt-1">Aspireya Assisted Submission Portal</h2>
 <p className="text-xs text-slate-600 mt-2 leading-relaxed">
 Over 40% of student scholarship submissions are rejected due to simple spelling mistakes, mismatch in names, or incorrect income certificates.
 Let Aspireya experts handle your profile creation, document scanning, caste verification, and portal submission.
 </p>
 </div>

 <div className="space-y-4">
 <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Expert Facilitation Plans & Charges:</h4>

 <div className={`p-4 rounded-xl border transition-all ${schBookingPlan === 'standard' ? 'bg-purple-100 border-purple-300' : 'bg-white border-slate-200 '}`}>
 <div className="flex justify-between items-start">
 <div>
 <h5 className="text-xs font-bold text-slate-800 ">Standard Facilitation</h5>
 <p className="text-[11px] text-slate-500 mt-0.5">Profile creation, document review, and single scholarship submission.</p>
 </div>
 <span className="text-sm font-extrabold text-cyan-600 shrink-0">₹100</span>
 </div>
 </div>

 <div className={`p-4 rounded-xl border transition-all ${schBookingPlan === 'premium' ? 'bg-purple-100 border-purple-300' : 'bg-white border-slate-200 '}`}>
 <div className="flex justify-between items-start">
 <div>
 <div className="flex items-center gap-1.5">
 <h5 className="text-xs font-bold text-slate-800 ">Premium Care Guarantee</h5>
 <span className="text-[9px] bg-cyan-100 text-cyan-700 px-1.5 py-0.2 rounded-full font-bold">RECOMMENDED</span>
 </div>
 <p className="text-[11px] text-slate-500 mt-0.5">Standard + dual-scheme check, document scanning compression, instant WhatsApp updates, and 100% rejection protection (free resubmission).</p>
 </div>
 <span className="text-sm font-extrabold text-cyan-600 shrink-0">₹150</span>
 </div>
 </div>
 </div>

 <div className="p-4 bg-slate-100 border border-slate-200 rounded-xl space-y-2">
 <div className="flex items-center gap-2 text-xs font-bold text-slate-800 ">
 <Shield className="w-4 h-4 text-emerald-600" />
 <span>Aspireya Protection Shield</span>
 </div>
 <p className="text-[11px] text-slate-500 leading-relaxed">
 Your document privacy is extremely secure. All certificate data is encrypted and immediately purged from our facilitation database once the college clerk accepts your submission.
 </p>
 </div>
 </div>

 {/* Form/Receipt column (col-span-7) */}
 <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-center shadow-sm">
 {!schBookingSuccess ? (
 <form
 onSubmit={async (e) => {
 e.preventDefault();
 if (!schBookingName || !schBookingPhone || !schBookingEmail || !schBookingCollege || !schBookingCourse || !schBookingYear) {
 triggerToast('Please complete all required fields.', 'error');
 return;
 }
 setSchBookingSubmitting(true);

 const loaded = await loadRazorpay();
 if (!loaded) {
 triggerToast('Razorpay SDK failed to load. Are you online?', 'error');
 setSchBookingSubmitting(false);
 return;
 }

 const amount = schBookingPlan === 'standard' ? 100 : 150;

 try {
 const orderRes = await fetchApi('/payments/create-order', {
 method: 'POST',
 body: JSON.stringify({ amount })
 });

 if (!orderRes.id) throw new Error('Order creation failed');

 // Fetch Live Razorpay Key ID Securely from Backend
 const configRes = await fetchApi('/config/razorpay');
 if (!configRes || !configRes.key_id) throw new Error('Razorpay configuration missing');

 const applicationData = {
 userId: user?.id || 'guest',
 scholarshipId: schSelectedForAssistance?.id || 'general-consult',
 scholarshipName: schSelectedForAssistance?.title || 'Comprehensive Consultation',
 amountPaid: amount,
 formFields: {
 fullName: schBookingName,
 phone: schBookingPhone,
 email: schBookingEmail,
 college: schBookingCollege,
 course: schBookingCourse,
 year: schBookingYear,
 aadhaar: schBookingAadhaar,
 notes: schBookingNotes,
 fileBase64: schBookingFile
 }
 };

 const options = {
 key: configRes.key_id,
 amount: orderRes.amount,
 currency: orderRes.currency,
 name: 'Aspireya Network',
 description: 'Scholarship Assistance Fee',
 order_id: orderRes.id,
 handler: async function (response: any) {
 try {
 triggerToast('Processing payment verification...', 'info');
 const verifyRes = await fetchApi('/payments/verify', {
 method: 'POST',
 body: JSON.stringify({
 razorpay_order_id: response.razorpay_order_id,
 razorpay_payment_id: response.razorpay_payment_id,
 razorpay_signature: response.razorpay_signature,
 applicationData
 })
 });
 if (verifyRes.success) {
 triggerToast('Payment successful! Receipt sent to email.', 'success');
 setSchBookingSuccess(verifyRes.application);
 // Refresh applications list
 const appRes = await fetchApi(`/scholarships/applications?email=${schBookingEmail}`);
 setSchBookingsList(appRes || []);
 } else {
 triggerToast('Payment verification failed.', 'error');
 }
 } catch (err) {
 triggerToast('Payment verification failed.', 'error');
 } finally {
 setSchBookingSubmitting(false);
 }
 },
 modal: {
 ondismiss: function () {
 setSchBookingSubmitting(false);
 }
 },
 prefill: {
 name: schBookingName,
 email: schBookingEmail,
 contact: schBookingPhone
 },
 theme: { color: '#9333ea' }
 };

 const rzp = new (window as any).Razorpay(options);
 rzp.on('payment.failed', function () {
 triggerToast('Payment failed or cancelled.', 'error');
 setSchBookingSubmitting(false);
 });
 rzp.open();
 } catch (err) {
 triggerToast('Error initiating checkout', 'error');
 setSchBookingSubmitting(false);
 }
 }}
 className="space-y-4 text-left"
 >
 <div className="border-b border-slate-200 pb-2">
 <h3 className="text-sm font-bold text-slate-800 ">Register for Assisted Form-Filling</h3>
 <p className="text-[11px] text-slate-500 mt-0.5">Submit your contact info. An assigned specialist will call you for document review.</p>
 </div>

 <div className="grid md:grid-cols-2 gap-4">
 {/* Name input */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Student Full Name</label>
 <div className="relative">
 <input
 type="text"
 required
 placeholder="Exact name as in HSC Marksheet"
 value={schBookingName}
 onChange={(e) => setSchBookingName(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 />
 <User className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
 </div>
 </div>

 {/* Phone input */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Active Phone / WhatsApp No</label>
 <div className="relative">
 <input
 type="tel"
 required
 placeholder="10-digit mobile number"
 value={schBookingPhone}
 onChange={(e) => setSchBookingPhone(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 />
 <Smartphone className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
 </div>
 </div>
 </div>

 <div className="grid md:grid-cols-2 gap-4">
 {/* Email input */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Email Address</label>
 <div className="relative">
 <input
 type="email"
 required
 placeholder="student@example.com"
 value={schBookingEmail}
 onChange={(e) => setSchBookingEmail(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 />
 <Mail className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
 </div>
 </div>

 {/* Selected Scholarship dropdown */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Target Scholarship Program</label>
 <select
 value={schSelectedForAssistance?.id || ''}
 onChange={(e) => {
 const found = scholarships.find(s => s.id === e.target.value);
 setSchSelectedForAssistance(found || null);
 }}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 >
 <option value="">-- General Consultation (All Categories) --</option>
 {scholarships.map(s => (
 <option key={s.id} value={s.id}>{s.title} ({s.platform})</option>
 ))}
 </select>
 </div>
 </div>

 <div className="grid md:grid-cols-2 gap-4">
 {/* College Name */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">College / Institute Name</label>
 <input
 type="text"
 required
 placeholder="e.g. Pune University"
 value={schBookingCollege}
 onChange={(e) => setSchBookingCollege(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>

 {/* Course */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Course / Degree</label>
 <input
 type="text"
 required
 placeholder="e.g. B.Tech Computer Science"
 value={schBookingCourse}
 onChange={(e) => setSchBookingCourse(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>
 </div>

 <div className="grid md:grid-cols-2 gap-4">
 {/* Year */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Current Year</label>
 <input
 type="text"
 required
 placeholder="e.g. 2nd Year"
 value={schBookingYear}
 onChange={(e) => setSchBookingYear(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>

 {/* Aadhaar */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Aadhaar Number (Optional)</label>
 <input
 type="text"
 placeholder="12-digit number"
 value={schBookingAadhaar}
 onChange={(e) => setSchBookingAadhaar(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>
 </div>

 {/* Notes */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Additional Notes</label>
 <textarea
 rows={2}
 placeholder="Any specific issues with your documents?"
 value={schBookingNotes}
 onChange={(e) => setSchBookingNotes(e.target.value)}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-purple-500 transition-colors resize-none"
 />
 </div>

 {/* File Upload */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Upload Required Documents (ZIP/PDF)</label>
 <input
 type="file"
 accept=".pdf,.zip,.rar"
 onChange={async (e) => {
 if (e.target.files && e.target.files[0]) {
 const base64 = await fileToBase64(e.target.files[0]);
 setSchBookingFile(base64);
 }
 }}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-500 focus:outline-none focus:border-purple-500 transition-colors file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200"
 />
 </div>

 {/* Plan selection */}
 <div className="space-y-1.5 text-left">
 <label className="text-[11px] text-slate-600 font-semibold">Select Support Tier</label>
 <div className="grid grid-cols-2 gap-3">
 <button
 type="button"
 onClick={() => setSchBookingPlan('standard')}
 className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${schBookingPlan === 'standard'
 ? 'bg-purple-100 border-purple-400'
 : 'bg-white border-slate-200 '
 }`}
 >
 <div className="flex justify-between items-center">
 <span className="text-xs font-bold text-slate-800 ">Standard</span>
 <span className="text-xs font-bold text-cyan-600">₹100</span>
 </div>
 <p className="text-[10px] text-slate-500 mt-0.5">Review & Submission</p>
 </button>

 <button
 type="button"
 onClick={() => setSchBookingPlan('premium')}
 className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${schBookingPlan === 'premium'
 ? 'bg-purple-100 border-purple-400'
 : 'bg-white border-slate-200 '
 }`}
 >
 <div className="flex justify-between items-center">
 <span className="text-xs font-bold text-slate-800 ">Premium Care</span>
 <span className="text-xs font-bold text-cyan-600">₹150</span>
 </div>
 <p className="text-[10px] text-slate-500 mt-0.5">Dual-Check + Rejection Shield</p>
 </button>
 </div>
 </div>

 {/* Submit button */}
 <button
 type="submit"
 disabled={schBookingSubmitting}
 className="w-full py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-300 text-xs font-bold text-slate-900 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer mt-2"
 >
 {schBookingSubmitting ? (
 <>
 <Loader2 className="w-4 h-4 animate-spin" />
 Processing Security Tokens & Creating Reservation...
 </>
 ) : (
 <>
 <CheckCircle className="w-4 h-4 text-purple-200" />
 Confirm Assistance Request (Pay ₹{schBookingPlan === 'standard' ? 100 : 150} at Submission)
 </>
 )}
 </button>

 <p className="text-[10px] text-slate-500 text-center leading-relaxed">
 🔒 Payments are processed securely during the documents compilation step. No upfront card detail required.
 </p>
 </form>
 ) : (
 /* Booking success receipt display */
 <div className="space-y-5 text-left bg-slate-50 border border-purple-200 p-5 md:p-6 rounded-2xl relative">
 <div className="absolute top-2 right-2 flex items-center gap-1 bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
 <Check className="w-3.5 h-3.5" />
 RESERVED
 </div>

 <div className="border-b border-slate-200 pb-3 space-y-1">
 <p className="text-[10px] text-cyan-700 font-mono tracking-widest uppercase">Secure Transaction Receipt</p>
 <h3 className="font-display font-bold text-base text-slate-800 ">Payment Successful!</h3>
 <p className="text-xs text-purple-600 font-mono">Receipt Number: {schBookingSuccess.applicationId || schBookingSuccess.id}</p>
 </div>

 <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
 <div>
 <p className="text-slate-500 font-mono text-[9px] uppercase">TRANSACTION ID</p>
 <p className="font-semibold text-slate-800 ">{schBookingSuccess.paymentId || 'N/A'}</p>
 </div>
 <div>
 <p className="text-slate-500 font-mono text-[9px] uppercase">SCHEME SELECTED</p>
 <p className="font-semibold text-slate-900 truncate max-w-[200px]" title={schBookingSuccess.scholarshipName || schBookingSuccess.schemeTitle}>
 {schBookingSuccess.scholarshipName || schBookingSuccess.schemeTitle}
 </p>
 </div>
 <div>
 <p className="text-slate-500 font-mono text-[9px] uppercase">STUDENT NAME</p>
 <p className="font-semibold text-slate-900">{schBookingSuccess.formFields?.fullName || schBookingSuccess.studentName}</p>
 </div>
 <div>
 <p className="text-slate-500 font-mono text-[9px] uppercase">CONTACT MOBILE</p>
 <p className="font-semibold text-slate-900">{schBookingSuccess.phone}</p>
 </div>
 <div>
 <p className="text-slate-500 font-mono text-[9px] uppercase">FACILITATION FEE</p>
 <p className="font-bold text-cyan-400">₹{schBookingSuccess.fee} (Pay on Success)</p>
 </div>
 <div className="col-span-2">
 <p className="text-slate-500 font-mono text-[9px] uppercase">ASSIGNED EXPERT SPECIALIST</p>
 <p className="font-semibold text-purple-300">{schBookingSuccess.expert}</p>
 </div>
 </div>

 {/* Stepper showing request workflow */}
 <div className="bg-white border border-white/5 p-4 rounded-xl space-y-3 text-left">
 <p className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Assistance Workflow Status Tracker:</p>
 <div className="grid grid-cols-4 gap-1 text-center relative pt-1">
 {[
 { label: 'Requested', active: true },
 { label: 'Doc Review', active: false },
 { label: 'Portal Sync', active: false },
 { label: 'Completed', active: false }
 ].map((step, sIdx) => (
 <div key={sIdx} className="space-y-1.5 flex flex-col items-center">
 <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step.active
 ? 'bg-purple-500 text-slate-900 shadow-md shadow-purple-500/20'
 : 'bg-white text-slate-500 border border-white/5'
 }`}>
 {sIdx + 1}
 </div>
 <p className={`text-[9px] font-mono ${step.active ? 'text-purple-300 font-bold' : 'text-slate-500'}`}>{step.label}</p>
 </div>
 ))}
 </div>
 </div>

 <div className="pt-2 flex gap-3">
 <button
 type="button"
 onClick={() => {
 const originalContent = document.body.innerHTML;
 const printArea = document.getElementById('assisted-filling-section')?.innerHTML || '';
 document.body.innerHTML = printArea;
 window.print();
 document.body.innerHTML = originalContent;
 window.location.reload();
 }}
 className="flex-grow py-2 bg-purple-600 hover:bg-purple-500 text-xs font-bold text-slate-900 rounded-lg transition-colors text-center cursor-pointer flex items-center justify-center gap-2"
 >
 <Download className="w-4 h-4" />
 Download Receipt
 </button>
 <button
 type="button"
 onClick={() => setSchBookingSuccess(null)}
 className="py-2 px-4 border border-slate-200 bg-white hover:bg-white text-xs text-slate-900 rounded-lg transition-all cursor-pointer"
 >
 Done
 </button>
 </div>
 </div>
 )}
 </div>
 </div>

 {/* List of active requests registered in this session/localstorage */}
 {schBookingsList.length > 0 && (
 <div id="previous-requests-panel" className="space-y-4 text-left">
 <div className="flex items-center justify-between border-b border-slate-200 pb-2">
 <h3 className="font-display font-bold text-lg text-slate-900">Your Registered Assistance Orders</h3>
 <span className="text-[10px] text-cyan-400 font-mono">{schBookingsList.length} Active Records</span>
 </div>

 <div className="space-y-3">
 {schBookingsList.map((b) => (
 <div key={b.id} className="p-4 bg-white border border-white/5 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
 <div className="space-y-1">
 <div className="flex items-center gap-2">
 <span className="text-[10px] font-bold text-purple-300 font-mono">{b.applicationId || b.id}</span>
 <span className="text-[9px] bg-purple-500/10 text-purple-400 border border-purple-500/25 px-2 py-0.2 rounded-full font-bold">
 Amount Paid: ₹{b.amountPaid || b.fee || 100}
 </span>
 </div>
 <h4 className="text-xs font-bold text-slate-900">{b.scholarshipName || b.schemeTitle}</h4>
 <p className="text-[10px] text-slate-500">
 Student: {b.formFields?.fullName || b.studentName} | Phone: {b.formFields?.phone || b.phone}
 </p>
 <p className="text-[10px] text-gray-500 font-mono mt-1">Payment ID: {b.paymentId || 'N/A'}</p>
 </div>

 <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-white/5">
 <div className="text-right">
 <p className="text-[9px] text-slate-500 font-mono">Status: <span className="text-emerald-400 font-bold uppercase">{b.status}</span></p>
 <p className="text-[9px] text-gray-500 font-mono">Date: {b.createdAt ? new Date(b.createdAt).toLocaleDateString() : b.date}</p>
 </div>
 <button
 onClick={() => {
 setSchSelectedForAssistance(scholarships.find(s => s.id === (b.scholarshipId || b.schemeId)) || null);
 setSchBookingSuccess(b);
 // Scroll up to receipt details panel
 const el = document.getElementById('assisted-filling-section');
 if (el) el.scrollIntoView({ behavior: 'smooth' });
 }}
 className="px-3 py-1 bg-white hover:bg-white text-slate-900 rounded text-[10px] font-bold border border-white/5 cursor-pointer"
 >
 View Receipt
 </button>
 </div>
 </div>
 ))}
 </div>
 </div>
 )}
 </div>
 )}


 {/* ==================================== */}
 {/* TAB 6: COMMUNITY DISCUSSION FORUMS */}
 {/* ==================================== */}
 {activeTab === 'community' && (
 <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 grid lg:grid-cols-12 gap-8 text-left">
 <div className="lg:col-span-12 border-b border-slate-200 pb-4">
 <h1 className="font-display font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#a855f7]">Aspireya Developer Community</h1>
 <p className="text-xs text-slate-500 mt-1">Discuss complex algorithmic designs, seek review codes, & view top system rankings.</p>
 </div>

 {/* Left pane: Threads & forms (col-span-8) */}
 <div className="lg:col-span-8 space-y-6">
 {!selectedThread ? (
 <>
 {/* Create post trigger */}
 {user ? (
 <form onSubmit={handleCreateThread} className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3.5">
 <h3 className="text-xs font-bold text-slate-700 tracking-wider">INITIATE DISCOVERY THREAD</h3>
 <div className="grid gap-3">
 <input
 type="text"
 required
 placeholder="Thread Title (e.g., Best React 19 state strategies for high frequency charts)"
 value={newThreadTitle}
 onChange={(e) => setNewThreadTitle(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none"
 />
 <textarea
 required
 placeholder="Describe the technical question or architecture overview detail..."
 value={newThreadContent}
 onChange={(e) => setNewThreadContent(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none h-24"
 />
 <div className="grid grid-cols-2 gap-3">
 <select
 value={newThreadCategory}
 onChange={(e) => setNewThreadCategory(e.target.value)}
 className="bg-white border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 "
 >
 <option value="General">General</option>
 <option value="System Design">System Design</option>
 <option value="Prompt Engineering">Prompt Engineering</option>
 <option value="Web Development">Web Development</option>
 </select>
 <input
 type="text"
 placeholder="Tags (comma-separated: react, prompt, redis)"
 value={newThreadTags}
 onChange={(e) => setNewThreadTags(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none"
 />
 </div>
 </div>
 <button
 type="submit"
 className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-bold text-slate-900 flex items-center gap-1.5 cursor-pointer shadow-md"
 >
 Publish Thread
 <PlusCircle className="w-4 h-4" />
 </button>
 </form>
 ) : (
 <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500 ">
 Please register or sign in to participate in discussion threads.
 </div>
 )}

 {/* List threads */}
 <div className="space-y-4">
 {forumThreads.map(t => (
 <div
 key={t.id}
 className="p-5 rounded-xl cosmic-glass border border-slate-200 hover:border-purple-500/30 transition-all flex flex-col justify-between space-y-4"
 >
 <div className="space-y-1.5">
 <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
 <span className="flex items-center gap-1.5">
 <img src={t.avatar} alt={t.author} className="w-5 h-5 rounded-full object-cover" />
 {t.author}
 </span>
 <span>{t.date}</span>
 </div>

 <h3
 onClick={() => setSelectedThread(t)}
 className="font-display font-semibold text-sm text-slate-800 hover:text-purple-500 cursor-pointer transition-colors"
 >
 {t.title}
 </h3>

 <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{t.content}</p>
 </div>

 <div className="flex items-center justify-between pt-3 border-t border-slate-200 text-xs text-slate-500 ">
 <div className="flex items-center gap-3">
 <button
 onClick={() => handleLikeThread(t.id)}
 className="flex items-center gap-1 hover:text-slate-800 transition-colors"
 >
 <ThumbsUp className="w-4 h-4 text-purple-400" />
 {t.likes}
 </button>
 <span className="flex items-center gap-1">
 <MessageSquare className="w-4 h-4 text-cyan-400" />
 {t.replies.length} replies
 </span>
 </div>

 <div className="flex gap-1.5">
 {t.tags.map((tag, i) => (
 <span key={i} className="text-[10px] bg-purple-500/10 border border-purple-500/10 text-purple-300 px-2 py-0.5 rounded-full">
 #{tag}
 </span>
 ))}
 </div>
 </div>
 </div>
 ))}
 </div>
 </>
 ) : (
 <div className="space-y-6">
 {/* Selected Thread detail view */}
 <button onClick={() => setSelectedThread(null)} className="text-xs text-purple-600 hover:underline inline-flex items-center gap-1">
 <ArrowLeft className="w-3.5 h-3.5" /> Back to thread list
 </button>

 <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
 <div className="flex items-center justify-between text-[11px] text-slate-500 ">
 <span className="flex items-center gap-1.5 font-bold">
 <img src={selectedThread.avatar} alt={selectedThread.author} className="w-6 h-6 rounded-full object-cover" />
 {selectedThread.author}
 </span>
 <span>{selectedThread.date}</span>
 </div>

 <h2 className="font-display font-bold text-lg text-slate-800 ">{selectedThread.title}</h2>
 <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">{selectedThread.content}</p>

 <div className="flex items-center gap-3 pt-3 border-t border-slate-200 ">
 <button
 onClick={() => handleLikeThread(selectedThread.id)}
 className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs flex items-center gap-1 text-purple-600 "
 >
 <ThumbsUp className="w-3.5 h-3.5" />
 Like ({selectedThread.likes})
 </button>
 </div>
 </div>

 {/* Replies timeline */}
 <div className="space-y-3.5">
 <h4 className="text-xs font-bold text-slate-500 tracking-wider">RESPONSES ({selectedThread.replies.length})</h4>

 {selectedThread.replies.map(rep => (
 <div key={rep.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
 <div className="flex items-center justify-between text-[10px] text-slate-500 ">
 <span className="flex items-center gap-1">
 <img src={rep.avatar} alt={rep.author} className="w-4 h-4 rounded-full object-cover" />
 {rep.author}
 </span>
 <span>{rep.date}</span>
 </div>
 <p className="text-xs text-slate-700 leading-relaxed leading-5">{rep.content}</p>
 </div>
 ))}

 {/* Submit reply */}
 {user ? (
 <form onSubmit={handleAddReply} className="pt-4 space-y-3">
 <textarea
 required
 placeholder="Submit reply or code solution block..."
 value={newReplyContent}
 onChange={(e) => setNewReplyContent(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg p-3 text-xs text-slate-800 focus:outline-none h-20"
 />
 <button type="submit" className="px-5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-bold text-slate-900">
 Post Reply
 </button>
 </form>
 ) : (
 <p className="text-xs text-center text-slate-500 pt-4">Sign in to participate in this discussion.</p>
 )}
 </div>
 </div>
 )}
 </div>

 {/* Right pane: leaderboard statistics (col-span-4) */}
 <div className="lg:col-span-4 space-y-6">
 <div className="p-5 rounded-xl cosmic-glass border border-slate-200 space-y-4">
 <h3 className="font-display font-bold text-xs text-cyan-400 tracking-wider flex items-center gap-1.5">
 <TrendingUp className="w-4.5 h-4.5" />
 STUDENT REPLICAS RANKINGS
 </h3>

 <div className="space-y-3">
 {leaderboard.map((leader, i) => (
 <div key={leader.id} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-200 ">
 <div className="flex items-center gap-2">
 <span className="font-mono text-cyan-400 w-4">#{i + 1}</span>
 <div className="w-5.5 h-5.5 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center font-bold text-[9px] text-slate-900">
 {leader.name ? leader.name.charAt(0).toUpperCase() : 'U'}
 </div>
 <span className="text-slate-700 truncate max-w-[120px] font-medium">{leader.name || 'Unknown'}</span>
 </div>
 <span className="font-mono text-purple-300 font-bold">{leader.points} XP</span>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>
 )}


 {/* ==================================== */}
 {/* TAB 7: STUDENT DASHBOARD */}
 {/* ==================================== */}
 {activeTab === 'dashboard' && (
 <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 text-left space-y-8">
 {user ? (
 <>
 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-6">
 <div>
 <h1 className="font-display font-bold text-3xl gradient-text">My Career Dashboard</h1>
 <p className="text-xs text-[#64748B] mt-1">Track your progress, certificates, and career readiness.</p>
 </div>

 <div className="flex items-center gap-3">
 <div className="bg-orange-50 border border-orange-100 px-4 py-2 rounded-xl flex items-center gap-2">
 <Flame className="w-5 h-5 text-[#FF7A00] fill-current" />
 <div>
 <span className="text-[10px] text-[#64748B] block font-mono uppercase">STREAK</span>
 <span className="text-xs text-[#0F172A] font-bold">{user.streak} Days</span>
 </div>
 </div>

 <div className="bg-purple-50 border border-purple-100 px-4 py-2 rounded-xl flex items-center gap-2">
 <Award className="w-5 h-5 text-[#A855F7]" />
 <div>
 <span className="text-[10px] text-[#64748B] block font-mono uppercase">TOTAL XP</span>
 <span className="text-xs text-[#0F172A] font-bold">{user.points} pts</span>
 </div>
 </div>
 </div>
 </div>

 {/* Dashboard Metrics grid */}
 <div className="grid md:grid-cols-12 gap-8">
 {/* Left: Unlocked badges and certificates */}
 <div className="md:col-span-8 space-y-6">

 {/* Unlocked Badges */}
 <div className="p-5 rounded-xl bg-white border border-[#E5E7EB] shadow-sm space-y-4">
 <h3 className="text-xs font-bold text-[#64748B] tracking-wider uppercase">🏆 Achievement Badges</h3>
 <div className="grid sm:grid-cols-2 gap-4">
 {(user.badges || []).map(b => (
 <div key={b.id} className="p-3 bg-orange-50 rounded-xl border border-orange-100 flex items-start gap-3">
 <div className="p-2 bg-[#FF7A00]/10 text-[#FF7A00] rounded-lg">
 <Award className="w-5 h-5" />
 </div>
 <div>
 <h4 className="text-xs font-bold text-[#0F172A]">{b.name}</h4>
 <p className="text-[10px] text-[#64748B] mt-0.5">{b.description}</p>
 </div>
 </div>
 ))}
 </div>
 </div>

 {/* Certificates container */}
 <div className="p-5 rounded-xl bg-slate-50/40 border border-slate-200 space-y-4">
 <h3 className="text-xs font-bold text-slate-600 tracking-wider">VERIFIED CERTIFICATIONS ({(user.certificates || []).length})</h3>
 {(user.certificates || []).length === 0 ? (
 <p className="text-xs text-gray-500">No course certifications issued yet. Complete all lessons of a guided course to generate credentials!</p>
 ) : (
 <div className="space-y-3">
 {(user.certificates || []).map(cert => (
 <div key={cert.id} className="p-4 bg-gradient-to-r from-purple-950/20 to-slate-950 border border-purple-500/20 rounded-xl space-y-3">
 <div className="flex items-center justify-between">
 <div>
 <h4 className="text-xs font-bold text-slate-900">{cert.courseTitle}</h4>
 <p className="text-[10px] text-slate-500 mt-0.5">Issued at: {cert.issuedAt.split('T')[0]}</p>
 </div>
 <span className="text-[10px] bg-purple-500/20 text-purple-300 font-mono px-2 py-1 rounded">
 VERIFIED
 </span>
 </div>
 <div className="pt-2 border-t border-white/5 text-[10px] text-cyan-300 font-mono flex justify-between">
 <span>Verification Code: {cert.verificationCode}</span>
 <span>Aspireya Node Index: {cert.id}</span>
 </div>
 </div>
 ))}
 </div>
 )}
 </div>
 </div>

 {/* Right: progress, quick continue */}
 <div className="md:col-span-4 space-y-6">
 <div className="p-5 rounded-xl bg-white border border-[#E5E7EB] shadow-sm space-y-4">
 <h3 className="font-display font-bold text-xs text-[#FF7A00] tracking-wider uppercase">Quick Access</h3>

 <div className="space-y-2 text-xs text-[#64748B]">
 <div className="flex justify-between py-1 border-b border-[#E5E7EB]">
 <span>Completed Lessons:</span>
 <span className="font-bold text-[#0F172A]">{totalCompletedLessons}</span>
 </div>
 <div className="flex justify-between py-1 border-b border-[#E5E7EB]">
 <span>Completed Paths:</span>
 <span className="font-bold text-[#0F172A]">{totalCompletedCourses}</span>
 </div>
 </div>

 <button
 onClick={() => setActiveTab('courses')}
 className="w-full py-2 rounded-lg bg-gradient-to-r from-[#FF7A00] to-[#FF9A3C] hover:from-[#e06a00] hover:to-[#FF7A00] text-xs font-bold text-slate-900 transition-all shadow-orange-200 shadow-md text-center"
 >
 Browse Courses
 </button>
 </div>

 <div className="p-5 rounded-xl cosmic-glass border border-slate-200 space-y-4 text-left">
 <div className="flex items-center gap-2 text-cyan-400">
 <Shield className="w-4 h-4" />
 <h3 className="font-display font-bold text-xs tracking-wider">SECURITY NOTIFICATIONS</h3>
 </div>

 <form onSubmit={handleUpdateProfileNotifications} className="space-y-4">
 <div>
 <label className="block text-[10px] text-slate-500 mb-1.5 font-bold uppercase tracking-wider">Mobile Number</label>
 <div className="relative">
 <Smartphone className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
 <input
 type="tel"
 placeholder="+1 (555) 019-2834"
 value={profilePhone}
 onChange={(e) => setProfilePhone(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg py-2 pl-9 pr-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>
 </div>

 <div className="space-y-2.5 pt-2">
 <label className="flex items-center justify-between cursor-pointer group">
 <span className="text-xs text-slate-600 group-hover:text-slate-900 transition-colors">Email Alert on login</span>
 <input
 type="checkbox"
 checked={profileEmailNotifications}
 onChange={(e) => setProfileEmailNotifications(e.target.checked)}
 className="w-4 h-4 rounded border-slate-200 text-purple-600 focus:ring-purple-500 bg-white"
 />
 </label>

 <label className="flex items-center justify-between cursor-pointer group">
 <span className="text-xs text-slate-600 group-hover:text-slate-900 transition-colors">SMS Alert on login</span>
 <input
 type="checkbox"
 checked={profileSmsNotifications}
 onChange={(e) => setProfileSmsNotifications(e.target.checked)}
 className="w-4 h-4 rounded border-slate-200 text-purple-600 focus:ring-purple-500 bg-white"
 />
 </label>
 </div>

 <button
 type="submit"
 disabled={profileSaving}
 className="w-full py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-xs font-bold text-slate-900 transition-colors text-center flex items-center justify-center gap-1.5 cursor-pointer"
 >
 {profileSaving ? (
 <>
 <Loader2 className="w-3.5 h-3.5 animate-spin" />
 Saving...
 </>
 ) : (
 <>
 <Check className="w-3.5 h-3.5" />
 Save Settings
 </>
 )}
 </button>
 </form>
 </div>

 {/* Real Inbox Configuration Card */}
 <div className="p-5 rounded-xl cosmic-glass border border-slate-200 space-y-4 text-left">
 <div className="flex items-center gap-2 text-cyan-400">
 <Mail className="w-4 h-4" />
 <h3 className="font-display font-bold text-xs tracking-wider">REAL INBOX DELIVERY</h3>
 </div>

 <p className="text-[11px] text-slate-500">
 Route your Aspireya login alerts directly to your personal mailbox using secure Google OAuth or a custom SMTP mail server.
 </p>

 {/* Delivery Mode Tabs */}
 <div className="grid grid-cols-2 gap-2 p-1 bg-white rounded-lg border border-white/5 text-center text-xs">
 <button
 type="button"
 onClick={() => setDeliveryTab('oauth')}
 className={`py-1.5 rounded-md font-medium transition-colors ${deliveryTab === 'oauth' ? 'bg-purple-600 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
 >
 Google OAuth
 </button>
 <button
 type="button"
 onClick={() => setDeliveryTab('smtp')}
 className={`py-1.5 rounded-md font-medium transition-colors ${deliveryTab === 'smtp' ? 'bg-purple-600 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
 >
 Custom SMTP
 </button>
 </div>

 {deliveryTab === 'oauth' ? (
 <div className="space-y-4 pt-1">
 {gmailToken ? (
 <div className="space-y-3">
 <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-xl space-y-2">
 <div className="flex items-center justify-between">
 <span className="text-[10px] text-green-400 font-mono font-bold tracking-wider">GMAIL API ACTIVE</span>
 <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
 </div>
 <p className="text-xs text-slate-900 font-medium truncate">{gmailEmail}</p>
 </div>

 <button
 type="button"
 onClick={handleSendTestGmail}
 className="w-full py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-slate-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
 >
 <Send className="w-3.5 h-3.5" />
 Send Live Test Email
 </button>

 <button
 type="button"
 onClick={handleDisconnectGmail}
 className="w-full py-1.5 rounded-lg bg-white hover:bg-red-500/20 hover:text-red-300 text-xs font-semibold text-slate-500 transition-colors border border-white/5"
 >
 Disconnect Account
 </button>
 </div>
 ) : (
 <div className="space-y-3">
 <p className="text-[10px] text-slate-500 leading-relaxed">
 Connect your personal Gmail account with one click to enable fully secure, instant security notifications via Google's official Workspace APIs.
 </p>
 <button
 type="button"
 onClick={handleConnectGmail}
 disabled={isConnectingGmail}
 className="w-full py-2.5 rounded-lg bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-xs font-bold text-slate-900 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-red-950/20"
 >
 {isConnectingGmail ? (
 <>
 <Loader2 className="w-4 h-4 animate-spin" />
 Connecting Google...
 </>
 ) : (
 <>
 <Sparkles className="w-4 h-4" />
 Connect Gmail with Google
 </>
 )}
 </button>
 </div>
 )}
 </div>
 ) : (
 <div className="space-y-3.5 pt-1">
 <div>
 <label className="block text-[10px] text-slate-500 mb-1 font-bold uppercase tracking-wider">SMTP Host</label>
 <input
 type="text"
 placeholder="smtp.gmail.com"
 value={smtpHost}
 onChange={(e) => setSmtpHost(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>

 <div className="grid grid-cols-3 gap-2">
 <div className="col-span-2">
 <label className="block text-[10px] text-slate-500 mb-1 font-bold uppercase tracking-wider">SMTP User</label>
 <input
 type="text"
 placeholder="mymail@gmail.com"
 value={smtpUser}
 onChange={(e) => setSmtpUser(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>
 <div>
 <label className="block text-[10px] text-slate-500 mb-1 font-bold uppercase tracking-wider">Port</label>
 <input
 type="text"
 placeholder="587"
 value={smtpPort}
 onChange={(e) => setSmtpPort(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>
 </div>

 <div>
 <label className="block text-[10px] text-slate-500 mb-1 font-bold uppercase tracking-wider">App Password / Pass</label>
 <input
 type="password"
 placeholder="••••••••••••••••"
 value={smtpPass}
 onChange={(e) => setSmtpPass(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>

 <div>
 <label className="block text-[10px] text-slate-500 mb-1 font-bold uppercase tracking-wider">Sender "From" Label (Optional)</label>
 <input
 type="text"
 placeholder='"Aspireya" <mymail@gmail.com>'
 value={smtpFrom}
 onChange={(e) => setSmtpFrom(e.target.value)}
 className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-900 focus:outline-none focus:border-purple-500 transition-colors"
 />
 </div>

 <button
 type="button"
 onClick={handleUpdateProfileNotifications}
 disabled={profileSaving}
 className="w-full py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-xs font-bold text-slate-900 transition-colors text-center flex items-center justify-center gap-1.5 cursor-pointer"
 >
 {profileSaving ? (
 <>
 <Loader2 className="w-3.5 h-3.5 animate-spin" />
 Saving SMTP...
 </>
 ) : (
 <>
 <Check className="w-3.5 h-3.5" />
 Save SMTP Configuration
 </>
 )}
 </button>
 </div>
 )}
 </div>

 </div>
 </div>
 </>
 ) : (
 <div className="text-center py-20 space-y-4">
 <h2 className="font-display font-bold text-2xl text-slate-900">Student Hub Restricted</h2>
 <p className="text-xs text-slate-500 max-w-sm mx-auto">Please assemble your student profile node by registering or signing in below.</p>
 <div className="flex justify-center gap-3">
 <button onClick={() => setAuthMode('login')} className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs text-slate-900">
 Sign In
 </button>
 <button onClick={() => setAuthMode('register')} className="px-5 py-2 rounded-lg bg-white text-xs text-slate-900 border border-white/5">
 Register
 </button>
 </div>
 </div>
 )}
 </div>
 )}


 {/* ==================================== */}
 {/* TAB 8: ABOUT PHILOSOPHY */}
 {/* ==================================== */}
 {activeTab === 'about' && (
 <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl mx-auto px-4 md:px-8 py-10">
 <div className="text-center space-y-4 max-w-2xl mx-auto">
 <h1 className="font-display font-bold text-3xl gradient-text">{cmsAbout?.title || 'About Aspireya'}</h1>
 <div className="w-16 h-1 bg-gradient-to-r from-[#FF7A00] to-[#A855F7] mx-auto rounded-full" />
 </div>

 <div className="space-y-6 text-sm text-[#64748B] leading-relaxed">
 <p>
 {cmsAbout?.mission || 'Aspireya is an AI-powered career intelligence platform designed to democratize career success. We provide comprehensive career guidance, free courses, scholarship assistance, resume building, and placement support to students across India and globally.'}
 </p>
 <p>
 {cmsAbout?.vision || 'We believe every student deserves expert career guidance, regardless of their background or financial situation. Our platform combines AI mentoring, community support, and practical tools to help students achieve their career goals.'}
 </p>
 </div>

 <div className="grid sm:grid-cols-3 gap-6 pt-6">
 {(cmsFeatures?.length > 0 ? cmsFeatures : [
 { title: 'Learn', description: 'Free courses with AI mentoring, guided roadmaps, and real-world skill building.' },
 { title: 'Grow', description: 'Resume builder, ATS checker, scholarship assistance, and career readiness tools.' },
 { title: 'Succeed', description: 'Community support, mock interviews, placement guidance, and internship connections.' }
 ]).map((pill, i) => (
 <div key={i} className="career-card p-5">
 <h3 className="font-display font-bold text-[#FF7A00] text-base">{pill.title}</h3>
 <p className="text-xs text-[#64748B] leading-relaxed mt-2">{pill.description || pill.text}</p>
 </div>
 ))}
 </div>
 </div>
 )}


 {/* ==================================== */}
 {/* TAB 9: CONTACT INTAKE FORM */}
 {/* ==================================== */}
 {activeTab === 'contact' && (
 <div className="max-w-xl mx-auto px-4 py-12 text-left">
 <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-sm space-y-6">
 <div className="border-b border-[#E5E7EB] pb-4">
 <h1 className="font-display font-bold text-2xl gradient-text">Contact Aspireya</h1>
 <p className="text-xs text-[#64748B] mt-1">We'd love to hear from you. Our team usually responds within 24 hours.</p>
 </div>

 <form onSubmit={(e) => { e.preventDefault(); triggerToast('Message received! We\'ll be in touch soon.', 'success'); }} className="space-y-4">
 <div>
 <label className="block text-xs text-[#0F172A] font-semibold mb-1.5">Your Name</label>
 <input required type="text" placeholder="John Doe" className="w-full bg-white border border-[#E5E7EB] rounded-xl p-2.5 text-xs text-[#0F172A] focus:outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-orange-100 transition-colors" />
 </div>
 <div>
 <label className="block text-xs text-[#0F172A] font-semibold mb-1.5">Email Address</label>
 <input required type="email" placeholder="you@example.com" className="w-full bg-white border border-[#E5E7EB] rounded-xl p-2.5 text-xs text-[#0F172A] focus:outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-orange-100 transition-colors" />
 </div>
 <div>
 <label className="block text-xs text-[#0F172A] font-semibold mb-1.5">Topic</label>
 <select className="w-full bg-white border border-[#E5E7EB] rounded-xl p-2.5 text-xs text-[#0F172A] focus:outline-none focus:border-[#FF7A00] transition-colors">
 <option>Career Guidance</option>
 <option>Scholarship Support</option>
 <option>Technical Issue</option>
 <option>Partnership Inquiry</option>
 </select>
 </div>
 <div>
 <label className="block text-xs text-[#0F172A] font-semibold mb-1.5">Message</label>
 <textarea required placeholder="Tell us how we can help..." className="w-full bg-white border border-[#E5E7EB] rounded-xl p-2.5 text-xs text-[#0F172A] h-24 focus:outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-orange-100 resize-none transition-colors" />
 </div>

 <button type="submit" className="w-full py-2.5 bg-gradient-to-r from-[#FF7A00] to-[#FF9A3C] hover:from-[#e06a00] hover:to-[#FF7A00] rounded-xl text-xs font-bold text-slate-900 transition-all shadow-lg shadow-orange-200 mt-2 hover:scale-[1.01]">
 Send Message
 </button>
 </form>
 </div>
 </div>
 )}





 {/* ==================================== */}
 {/* TAB 10: ADMIN PANEL */}
 {/* ==================================== */}
 {activeTab === 'admin' && (
 <div className="max-w-4xl mx-auto px-4 md:px-8 py-10 text-left">
 <div className="border-b border-white/5 pb-4 mb-8">
 <h1 className="font-display font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#a855f7]">Administrator Command Node</h1>
 <p className="text-xs text-slate-500 mt-1">Top-level access to system configurations, content, and user data.</p>
 </div>

 <div className="grid md:grid-cols-2 gap-8">
 {/* Insert Course Module */}
 <div className="p-5 rounded-xl bg-slate-50/50 border border-slate-200 space-y-4">
 <h3 className="text-xs font-bold text-cyan-400 tracking-wider">INDEX NEW GUIDED COURSE</h3>

 <div className="space-y-3">
 <div>
 <label className="block text-[10px] text-slate-500 mb-1">Course Title</label>
 <input
 type="text"
 placeholder="e.g., Intro to Neural Vector Embeddings"
 value={adminTitle}
 onChange={(e) => setAdminTitle(e.target.value)}
 className="w-full bg-slate-50 border border-white/5 rounded px-2 py-1.5 text-xs text-slate-900"
 />
 </div>

 <div>
 <label className="block text-[10px] text-slate-500 mb-1">Category</label>
 <input
 type="text"
 placeholder="Artificial Intelligence"
 value={adminCategory}
 onChange={(e) => setAdminCategory(e.target.value)}
 className="w-full bg-slate-50 border border-white/5 rounded px-2 py-1.5 text-xs text-slate-900"
 />
 </div>

 <div className="grid grid-cols-2 gap-3">
 <div>
 <label className="block text-[10px] text-slate-500 mb-1">Difficulty</label>
 <select
 value={adminDifficulty}
 onChange={(e: any) => setAdminDifficulty(e.target.value)}
 className="w-full bg-slate-50 border border-white/5 rounded p-1.5 text-xs text-slate-900"
 >
 <option value="Easy">Easy</option>
 <option value="Medium">Medium</option>
 <option value="Hard">Hard</option>
 </select>
 </div>
 </div>

 <div>
 <label className="block text-[10px] text-slate-500 mb-1">Overview Description</label>
 <textarea
 placeholder="Deep description summary..."
 value={adminDesc}
 onChange={(e) => setAdminDesc(e.target.value)}
 className="w-full bg-slate-50 border border-white/5 rounded p-2 text-xs text-slate-900 h-16"
 />
 </div>

 <button
 onClick={handleAdminAddCourse}
 className="w-full py-2 rounded bg-purple-600 hover:bg-purple-500 text-xs font-bold text-slate-900 transition-colors"
 >
 Assemble Course Database Node
 </button>
 </div>
 </div>

 {/* Cluster analytics indicator stats */}
 <div className="p-5 rounded-xl bg-slate-50/50 border border-slate-200 space-y-4">
 <h3 className="text-xs font-bold text-cyan-400 tracking-wider">CLUSTER ANALYTICS METRICS</h3>

 <div className="space-y-3.5 text-xs text-slate-600">
 <div className="flex justify-between py-1.5 border-b border-white/5">
 <span>Active WebSocket Connections:</span>
 <span className="font-mono text-emerald-400 font-bold">1 Node live</span>
 </div>
 <div className="flex justify-between py-1.5 border-b border-white/5">
 <span>Average Compilation Latency:</span>
 <span className="font-mono text-cyan-400">12 ms</span>
 </div>
 <div className="flex justify-between py-1.5 border-b border-white/5">
 <span>Database Integrity Status:</span>
 <span className="font-mono text-emerald-400">OPTIMAL</span>
 </div>
 <div className="flex justify-between py-1.5 border-b border-white/5">
 <span>Gemini Core Pipeline Endpoint:</span>
 <span className="font-mono text-purple-400">ACTIVE</span>
 </div>
 </div>
 </div>
 </div>

 {/* Admin Scholarship Applications Section */}
 <div className="p-5 rounded-xl bg-slate-50/50 border border-slate-200 space-y-4">
 <div className="flex justify-between items-center">
 <h3 className="text-xs font-bold text-cyan-400 tracking-wider">SCHOLARSHIP APPLICATIONS (RAZORPAY)</h3>
 <span className="text-[10px] bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded font-mono">{adminApplications.length} Total</span>
 </div>

 <div className="space-y-3">
 {adminApplications.map((app: any) => (
 <div key={app.id} className="p-3 bg-white border border-white/5 rounded-lg text-xs flex flex-col md:flex-row justify-between gap-3">
 <div className="space-y-1 text-left">
 <div className="flex gap-2">
 <span className="font-bold text-purple-400 font-mono">{app.applicationId}</span>
 <span className="text-slate-500">|</span>
 <span className="font-bold text-slate-900">{app.formFields?.fullName}</span>
 </div>
 <p className="text-[10px] text-slate-500">
 {app.scholarshipName} - {app.formFields?.college} ({app.formFields?.course})
 </p>
 <p className="text-[10px] text-emerald-400 font-mono">
 Payment ID: {app.paymentId} (₹{app.amountPaid})
 </p>
 </div>

 <div className="flex items-center gap-2">
 <select
 value={app.status}
 onChange={async (e) => {
 try {
 const res = await fetchApi(`/admin/applications/${app.id}/status`, {
 method: 'PUT',
 body: JSON.stringify({ status: e.target.value })
 });
 if (res.success) {
 setAdminApplications(prev => prev.map(p => p.id === app.id ? { ...p, status: e.target.value } : p));
 triggerToast('Application status updated', 'success');
 }
 } catch (err) {
 triggerToast('Failed to update status', 'error');
 }
 }}
 className="bg-slate-50 border border-slate-200 rounded px-2 py-1 text-[10px] text-slate-900 focus:outline-none"
 >
 <option value="Pending Review">Pending Review</option>
 <option value="In Progress">In Progress</option>
 <option value="Completed">Completed</option>
 <option value="Rejected">Rejected</option>
 </select>

 {app.formFields?.fileBase64 && (
 <a
 href={app.formFields.fileBase64}
 download={`Documents_${app.applicationId}.zip`}
 className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded text-[10px] font-bold hover:bg-cyan-500/30 transition-colors"
 >
 Files
 </a>
 )}
 </div>
 </div>
 ))}

 {adminApplications.length === 0 && (
 <p className="text-xs text-gray-500 text-center py-4">No applications received yet.</p>
 )}
 </div>
 </div>
 </div>
 )}

 </main>

 {/* FOOTER */}
 <footer className="bg-[#0F172A] border-t border-white/5 py-12 px-4 md:px-8 z-20 relative text-left">
 <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

 <div className="space-y-4">
 <div className="flex items-center">
 <img src={logoImg} alt="Aspireya Logo" className="h-10 w-auto bg-white/90 rounded-md p-1.5" />
 </div>
 <p className="text-xs text-slate-500 leading-relaxed">
 Your AI-powered career intelligence platform. Free courses, scholarship guidance, resume builder, and expert mentoring — all in one place.
 </p>
 </div>

 <div>
 <h4 className="text-xs font-bold text-slate-900 tracking-wider uppercase mb-3">Courses</h4>
 <ul className="text-xs text-slate-500 space-y-2">
 <li><button onClick={() => { setActiveTab('courses'); setCategoryFilter('Prompt Engineering'); }} className="hover:text-[#FF7A00] transition-colors">Prompt Engineering</button></li>
 <li><button onClick={() => { setActiveTab('courses'); setCategoryFilter('System Design'); }} className="hover:text-[#FF7A00] transition-colors">System Design</button></li>
 <li><button onClick={() => { setActiveTab('courses'); setCategoryFilter('Web Development'); }} className="hover:text-[#FF7A00] transition-colors">Web Development</button></li>
 <li><button onClick={() => { setActiveTab('courses'); setCategoryFilter('Artificial Intelligence'); }} className="hover:text-[#FF7A00] transition-colors">Artificial Intelligence</button></li>
 </ul>
 </div>

 <div>
 <h4 className="text-xs font-bold text-slate-900 tracking-wider uppercase mb-3">Resources</h4>
 <ul className="text-xs text-slate-500 space-y-2">
 <li><button onClick={() => setActiveTab('roadmaps')} className="hover:text-[#FF7A00] transition-colors">Career Roadmaps</button></li>
 <li><button onClick={() => setActiveTab('scholarship')} className="hover:text-[#FF7A00] transition-colors">Scholarship Hub</button></li>
 <li><button onClick={() => setActiveTab('community')} className="hover:text-[#FF7A00] transition-colors">Student Community</button></li>
 <li><button onClick={() => setActiveTab('about')} className="hover:text-[#FF7A00] transition-colors">About Aspireya</button></li>
 </ul>
 </div>

 <div className="space-y-4">
 <h4 className="text-xs font-bold text-slate-900 tracking-wider uppercase mb-3">Stay Updated</h4>
 <p className="text-xs text-slate-500 leading-relaxed">Get the latest career tips, scholarships, and course updates.</p>
 <div className="flex gap-2">
 <input
 type="email"
 placeholder="your@email.com"
 className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-[#FF7A00] flex-grow transition-colors"
 />
 <button
 onClick={() => triggerToast('Successfully subscribed!', 'success')}
 className="px-3 py-1.5 bg-gradient-to-r from-[#FF7A00] to-[#FF9A3C] hover:from-[#e06a00] hover:to-[#FF7A00] rounded-lg text-xs font-bold text-slate-900 transition-all cursor-pointer"
 >
 Subscribe
 </button>
 </div>
 </div>
 </div>

 <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
 <p>© {new Date().getFullYear()} {cmsSiteConfig?.siteName || 'Aspireya Network'}. Empowering career journeys globally. All rights reserved.</p>
 <div className="flex gap-4">
 <a href={cmsSiteConfig?.githubUrl || '#'} className="hover:text-[#FF7A00] transition-colors">GitHub</a>
 <a href={cmsSiteConfig?.twitterUrl || '#'} className="hover:text-[#FF7A00] transition-colors">Twitter</a>
 <a href="#" className="hover:text-[#FF7A00] transition-colors">LinkedIn</a>
 </div>
 </div>
 </footer>
 </div>
 );
}
