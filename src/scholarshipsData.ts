export interface Scholarship {
  id: string;
  title: string;
  department: string;
  category: 'OBC' | 'SC' | 'ST' | 'EBC' | 'Minority' | 'Girls';
  platform: 'MahaDBT' | 'National Scholarship Portal (NSP)' | 'AICTE Portal' | 'State Government';
  eligibility: string;
  incomeLimit: string;
  benefits: string;
  requiredDocuments: string[];
  portalUrl: string;
  enableAssistance?: boolean;
}

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'mahadbt-obc',
    title: 'Post Matric Scholarship to OBC Students',
    department: 'VJNT, OBC and SBC Welfare Department',
    category: 'OBC',
    platform: 'MahaDBT',
    eligibility: 'Applicant must be of OBC category. Min 75% attendance. Admitted through CAP round (for professional courses).',
    incomeLimit: 'Family income must be ≤ ₹1,00,000 per annum.',
    benefits: '50% tuition and exam fee reimbursement, plus a monthly maintenance allowance of up to ₹190.',
    requiredDocuments: [
      'Caste Certificate (issued by competent authority)',
      'Income Certificate from Tahsildar (strictly financial year 2024-25 / latest)',
      'Domicile Certificate of Maharashtra',
      'Previous Year Marksheet (SSC / HSC / Semester)',
      'CAP Allotment Letter (if applicable)',
      'College Fee Receipt & Admission Confirmation Letter',
      'Aadhaar Card & Bank Passbook (linked with NPCI)'
    ],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    id: 'mahadbt-ebc',
    title: 'Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Yojna (EBC)',
    department: 'Directorate of Higher Education (DHE) / DTE',
    category: 'EBC',
    platform: 'MahaDBT',
    eligibility: 'General / Open / SEBC category students admitted to professional or non-professional courses.',
    incomeLimit: 'Family income must be ≤ ₹8,00,000 per annum.',
    benefits: '50% reimbursement of tuition fees & exam fees for professional courses. 100% reimbursement for non-professional courses.',
    requiredDocuments: [
      'Income Certificate (Authorized Tahsildar issued)',
      'Domicile Certificate of Maharashtra State',
      'Previous Year Marksheet (No backlogs or ATKT for specific renewals)',
      'Parents Declaration Certificate (regarding number of child beneficiaries, max 2)',
      'CAP Round Allotment Letter',
      'Fee Receipt & College Bonafide Certificate'
    ],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    id: 'mahadbt-sc',
    title: 'Post-Matric Scholarship Scheme for SC Students',
    department: 'Social Justice and Special Assistance Department',
    category: 'SC',
    platform: 'MahaDBT',
    eligibility: 'Scheduled Caste student studying in a recognized government or private college.',
    incomeLimit: 'Family income must be ≤ ₹2,50,000 per annum.',
    benefits: '100% Tuition & Exam Fees concession + Monthly Maintenance Allowance of up to ₹1,200.',
    requiredDocuments: [
      'Caste Certificate & Caste Validity Certificate (for Professional)',
      'Income Certificate from Tahsildar',
      'Domicile Certificate of Maharashtra',
      'Previous Year Marksheet (Pass status)',
      'College Bonafide Certificate & Admission Fee Receipt',
      'Aadhaar card linked with active Bank Account'
    ],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    id: 'mahadbt-st',
    title: 'Post-Matric Scholarship Scheme for ST Students',
    department: 'Tribal Development Department',
    category: 'ST',
    platform: 'MahaDBT',
    eligibility: 'Scheduled Tribe student pursuing post-matriculation courses.',
    incomeLimit: 'Family income must be ≤ ₹2,50,000 per annum.',
    benefits: '100% tuition fee reimbursement + dynamic hostel maintenance allowance and book bank supports.',
    requiredDocuments: [
      'Caste Certificate & Tribe Validity Certificate',
      'Family Income Certificate (Tahsildar)',
      'Domicile Certificate',
      'Previous Marksheets (Passing results)',
      'Fee Receipt and Bonafide Certificate',
      'Hostel Accommodation Certificate (if hosteller)'
    ],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    id: 'mahadbt-minority',
    title: 'State Government Minority Scholarship Part II',
    department: 'Minority Development Department',
    category: 'Minority',
    platform: 'MahaDBT',
    eligibility: 'Belong to Muslim, Buddhist, Christian, Sikh, Parsi, Jain, or Jewish communities pursuing Higher & Technical Education.',
    incomeLimit: 'Family annual income must be ≤ ₹8,00,000.',
    benefits: 'Up to ₹25,000 annual scholarship allowance towards course tuition fees.',
    requiredDocuments: [
      'Minority Community Self-Declaration Form',
      'Domicile Certificate of Maharashtra',
      'Income Certificate from Tahsildar',
      'Previous Year Academic Marksheet',
      'Aadhaar & Bank Account detail (NPCI mapped)',
      'College Admission Fee Receipt'
    ],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  },
  {
    id: 'nsp-central-sector',
    title: 'Central Sector Scheme of Scholarships for College & University Students',
    department: 'Department of Higher Education (Ministry of Education)',
    category: 'EBC',
    platform: 'National Scholarship Portal (NSP)',
    eligibility: 'Students scoring above 80th percentile in Class XII board exams pursuing regular graduation/post-graduation.',
    incomeLimit: 'Family annual income must be ≤ ₹4,50,000.',
    benefits: '₹12,000 per annum for graduation (years 1-3) and ₹20,000 per annum for post-graduation.',
    requiredDocuments: [
      'Class XII Scorecard / Board Merit Certificate',
      'Family Income Certificate',
      'Aadhaar Card',
      'Bonafide Student Certificate issued by College Head',
      'Bank Passbook photocopy'
    ],
    portalUrl: 'https://scholarships.gov.in/'
  },
  {
    id: 'nsp-pragati',
    title: 'AICTE Pragati Scholarship Scheme for Girl Students',
    department: 'All India Council for Technical Education',
    category: 'Girls',
    platform: 'AICTE Portal',
    eligibility: 'Girl students admitted to 1st year of technical Degree/Diploma in AICTE-approved institutions. Max 2 girls per family.',
    incomeLimit: 'Family annual income must be ≤ ₹8,00,000.',
    benefits: '₹50,000 per annum flat for college tuition fees, computer purchase, books, or hostel equipment.',
    requiredDocuments: [
      'Admission CAP Confirmation Letter',
      'Class X & XII Marksheets',
      'Family Income Certificate (Authorized)',
      'Aadhaar Card & Bank account seeding form',
      'Bonafide Certificate from Institute',
      'Self-Declaration for single/two-girl child status'
    ],
    portalUrl: 'https://scholarships.gov.in/'
  },
  {
    id: 'mahadbt-punjabrao',
    title: 'Dr. Punjabrao Deshmukh Vasatigruh Nirvah Bhatta Yojna',
    department: 'Directorate of Technical Education (DTE)',
    category: 'EBC',
    platform: 'MahaDBT',
    eligibility: 'Children of registered alpabhudharak (small landholders) or labor families pursuing professional courses and staying in hostels.',
    incomeLimit: 'Family annual income must be ≤ ₹8,00,000.',
    benefits: 'Hostel maintenance allowance up to ₹30,000 per annum depending on metro/non-metro hostel locations.',
    requiredDocuments: [
      'Income Certificate from competent authority',
      'Alpabhudharak Certificate / Registered Labor Certificate of Parents',
      'Registered Hostel Agreement / Warden Certificate with Rent Receipts',
      'Domicile Certificate of Maharashtra',
      'Previous academic marksheet'
    ],
    portalUrl: 'https://mahadbt.maharashtra.gov.in/'
  }
];

export const STEP_PROCESS = [
  {
    step: 1,
    title: 'Portal Selection & New Registration',
    description: 'Create an account on the relevant platform (MahaDBT for Maharashtra state schemes, NSP for National/Central schemes).',
    details: [
      'MahaDBT: Click "New Applicant Registration" and verify Aadhaar Number.',
      'A OTP will be dispatched to your Aadhaar-linked mobile phone.',
      'Create a unique username and a high-security password.'
    ],
    tips: 'Aadhaar must be linked to your active mobile number, or you will need to complete biometric authentication at a local center.'
  },
  {
    step: 2,
    title: 'Aadhaar Bank Seeding & NPCI Mapping',
    description: 'Ensure your scholarship bank account is actively seeded with your Aadhaar and NPCI mapping is verified.',
    details: [
      'Direct Benefit Transfer (DBT) funds are disbursed strictly via Aadhaar-based payments.',
      'Visit your bank branch and request "NPCI Mapping Form" if not already mapped.',
      'Verify status on UIDAI website under "Bank Seeding Status".'
    ],
    tips: 'If your bank account is inactive or not NPCI-mapped, government funds will bounce, causing critical scholarship rejection.'
  },
  {
    step: 3,
    title: 'Complete Profile Details',
    description: 'Fill all 6 mandatory profile sections: Personal Information, Address, Caste/Category, Past Qualification, Current Course, and Hostel Status.',
    details: [
      'Provide exact names matching your High School Marksheet.',
      'Caste/Category details: Provide Caste Certificate number and date of issue.',
      'Current Course: Select University, College, and exact Branch correctly. Ensure your year of study is accurate.'
    ],
    tips: 'Even a minor spelling discrepancy between your Aadhaar and SSC Marksheet can lead to system rejection.'
  },
  {
    step: 4,
    title: 'Apply for Scheme',
    description: 'Navigate to "Scheme Choice" or "All Schemes", select your respective department, and apply for the correct scheme matching your category.',
    details: [
      'OBC students: Select VJNT, OBC & SBC Department -> Post Matric Scholarship.',
      'General/Open students: Select Higher Education Department -> Rajarshi Shahu Maharaj Scholarship.',
      'Verify that you are applying as a "Fresh" applicant if in 1st year, or "Renewal" if in subsequent years.'
    ],
    tips: 'Applying to an incorrect scheme will result in immediate rejection, and you will have to wait for the next term window to reapply.'
  },
  {
    step: 5,
    title: 'Upload Official Documents & Submit',
    description: 'Scan and upload high-resolution PDFs of all required certificates. Review the complete application draft and submit.',
    details: [
      'All uploaded files must be under 250KB and clearly legible.',
      'Upload Tahsildar-authorized Income Certificate (no Form 16 unless authorized).',
      'Click "Apply", preview the complete form, and click "Submit Application".'
    ],
    tips: 'Check the "My Applied Schemes" page regularly to ensure no "Redeclare" or "Scrutiny Query" status is pending. Reply to queries within 7 days!'
  }
];
