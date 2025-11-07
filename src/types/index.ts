// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'company' | 'admin';
  university?: string;
  gradYear?: number;
  degree?: string;
  city: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  bio?: string;
  profileCompleteScore: number;
  rating?: number;
  createdAt: Date;
  updatedAt: Date;
  isVerified: boolean;
  passedSkills?: string[]; // Skills user has passed evaluation for
}

// Company Types
export interface Company {
  id: string;
  userId: string;
  name: string;
  website?: string;
  tagline?: string;
  verified: boolean;
  city: string;
  registrationDocUrl?: string;
  createdAt: Date;
}

// Course Types
export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  durationWeeks: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  modulesCount: number;
  coverImageUrl?: string;
  published: boolean;
  createdBy: string;
  createdAt: Date;
  rating?: number;
  enrollCount?: number;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  order: number;
  lessonsCount: number;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  contentType: 'video' | 'article' | 'quiz' | 'assignment';
  contentUrl?: string;
  order: number;
  durationMinutes?: number;
}

// Enrollment Types
export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  status: 'enrolled' | 'in_progress' | 'completed';
  progressPercent: number;
  enrolledAt: Date;
  completedAt?: Date;
  paymentTxId?: string;
}

// Assessment Types
export interface Assessment {
  id: string;
  userId: string;
  assessmentType: 'onboarding' | 'earning_eligibility' | 'course_final';
  score: number;
  result: 'not_ready' | 'needs_foundation' | 'ready' | 'ready_for_earning';
  dataJson?: any;
  createdAt: Date;
}

// Certificate Types
export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  certCode: string;
  issuedAt: Date;
  metadataJson?: any;
  verifierSignature?: string;
}

// Task Types
export interface Task {
  id: string;
  title: string;
  description: string;
  ownerCompanyId?: string;
  postedByAdmin: boolean;
  requiredSkills: string[];
  payout: number;
  complexity: 'easy' | 'medium' | 'hard';
  positions: number;
  status: 'open' | 'assigned' | 'completed' | 'closed';
  escrowTxId?: string;
  createdAt: Date;
  deadline: Date;
}

export interface TaskApplication {
  id: string;
  taskId: string;
  userId: string;
  coverNote: string;
  status: 'applied' | 'shortlisted' | 'assigned' | 'rejected';
  appliedAt: Date;
}

export interface Submission {
  id: string;
  taskId: string;
  userId: string;
  submissionUrl?: string;
  status: 'submitted' | 'approved' | 'revision_requested' | 'rejected';
  reviewerId?: string;
  reviewerComments?: string;
  submittedAt: Date;
  approvedAt?: Date;
}

// Transaction Types
export interface Transaction {
  id: string;
  txRef: string;
  fromId: string;
  toId: string;
  amount: number;
  commission: number;
  type: 'credit' | 'debit';
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
}

export interface Wallet {
  id: string;
  userId: string;
  balanceAvailable: number;
  balancePending: number;
  lastUpdated: Date;
}

// Message Types
export interface Message {
  id: string;
  conversationId: string;
  fromId: string;
  toId: string;
  content: string;
  attachmentsJson?: any;
  status: 'sent' | 'delivered' | 'read';
  createdAt: Date;
}

// Auth Types
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'company';
  city: string;
  university?: string;
  gradYear?: number;
  degree?: string;
  companyName?: string;
  website?: string;
}
