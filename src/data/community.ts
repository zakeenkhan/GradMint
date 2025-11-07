// Community data types and sample data

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
    role: 'student' | 'mentor' | 'company' | 'admin';
    verified: boolean;
  };
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
  likes: number;
  likedBy: string[];
  replies: number;
  views: number;
  isPinned: boolean;
  isSolved?: boolean;
}

export interface ForumComment {
  id: string;
  postId: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
    role: 'student' | 'mentor' | 'company' | 'admin';
    verified: boolean;
  };
  createdAt: string;
  likes: number;
  likedBy: string[];
  isAccepted?: boolean;
}

export interface Mentor {
  id: string;
  name: string;
  avatar?: string;
  title: string;
  company?: string;
  expertise: string[];
  rating: number;
  reviewCount: number;
  totalSessions: number;
  hourlyRate: number;
  availability: 'available' | 'busy' | 'offline';
  location: string;
  languages: string[];
  bio: string;
  verified: boolean;
  yearsOfExperience: number;
  education: string;
  achievements: string[];
}

export interface MentorshipSession {
  id: string;
  mentorId: string;
  studentId: string;
  mentorName: string;
  studentName: string;
  topic: string;
  description: string;
  date: string;
  time: string;
  duration: number;
  type: 'video' | 'audio' | 'chat';
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
  isPaid: boolean;
  meetingLink?: string;
}

// Sample forum posts
export const forumPostsData: ForumPost[] = [
  {
    id: 'POST001',
    title: 'How to prepare for React interviews?',
    content: 'I have an interview coming up next week for a React developer position. What topics should I focus on? Any tips for common questions?',
    author: {
      id: 'USER001',
      name: 'Ahmed Khan',
      role: 'student',
      verified: false
    },
    category: 'Career Advice',
    tags: ['React', 'Interview', 'Frontend'],
    createdAt: '2024-11-05T10:30:00Z',
    likes: 24,
    likedBy: [],
    replies: 8,
    views: 156,
    isPinned: false,
    isSolved: true
  },
  {
    id: 'POST002',
    title: 'Best resources for learning Machine Learning?',
    content: 'I want to transition into ML/AI field. What are the best online courses, books, or projects to start with? I have basic Python knowledge.',
    author: {
      id: 'USER002',
      name: 'Sara Ali',
      role: 'student',
      verified: true
    },
    category: 'Learning Resources',
    tags: ['Machine Learning', 'AI', 'Python'],
    createdAt: '2024-11-04T14:20:00Z',
    likes: 45,
    likedBy: [],
    replies: 15,
    views: 289,
    isPinned: true,
    isSolved: false
  },
  {
    id: 'POST003',
    title: 'Freelancing vs Full-time: Which is better for fresh graduates?',
    content: 'I just graduated and got offers for both freelance projects and a full-time position. What are the pros and cons of each? Need advice!',
    author: {
      id: 'USER003',
      name: 'Bilal Ahmed',
      role: 'student',
      verified: false
    },
    category: 'Career Advice',
    tags: ['Freelancing', 'Career', 'Fresh Graduate'],
    createdAt: '2024-11-03T09:15:00Z',
    likes: 32,
    likedBy: [],
    replies: 12,
    views: 198,
    isPinned: false,
    isSolved: false
  },
  {
    id: 'POST004',
    title: 'How to negotiate salary as a junior developer?',
    content: 'I received a job offer but the salary seems low. How do I negotiate without losing the opportunity? What should I consider?',
    author: {
      id: 'USER004',
      name: 'Fatima Noor',
      role: 'student',
      verified: true
    },
    category: 'Career Advice',
    tags: ['Salary', 'Negotiation', 'Junior Developer'],
    createdAt: '2024-11-02T16:45:00Z',
    likes: 56,
    likedBy: [],
    replies: 20,
    views: 412,
    isPinned: false,
    isSolved: true
  }
];

// Sample comments
export const forumCommentsData: ForumComment[] = [
  {
    id: 'COMMENT001',
    postId: 'POST001',
    content: 'Focus on hooks (useState, useEffect, useContext), component lifecycle, and state management. Also practice building small projects to demonstrate your skills.',
    author: {
      id: 'MENTOR001',
      name: 'Ali Hassan',
      role: 'mentor',
      verified: true
    },
    createdAt: '2024-11-05T11:00:00Z',
    likes: 12,
    likedBy: [],
    isAccepted: true
  },
  {
    id: 'COMMENT002',
    postId: 'POST001',
    content: 'Don\'t forget about performance optimization! Learn about React.memo, useMemo, and useCallback. Interviewers love asking about these.',
    author: {
      id: 'USER005',
      name: 'Zainab Khan',
      role: 'student',
      verified: false
    },
    createdAt: '2024-11-05T12:30:00Z',
    likes: 8,
    likedBy: []
  }
];

// Sample mentors
export const mentorsData: Mentor[] = [
  {
    id: 'MENTOR001',
    name: 'Ali Hassan',
    avatar: '',
    title: 'Senior Software Engineer',
    company: 'Google',
    expertise: ['React', 'Node.js', 'System Design', 'Career Guidance'],
    rating: 4.9,
    reviewCount: 87,
    totalSessions: 156,
    hourlyRate: 5000,
    availability: 'available',
    location: 'Islamabad, Pakistan',
    languages: ['English', 'Urdu'],
    bio: '8+ years of experience in full-stack development. Worked at Google, Microsoft, and several startups. Passionate about mentoring fresh graduates and helping them land their dream jobs.',
    verified: true,
    yearsOfExperience: 8,
    education: 'MS Computer Science, NUST',
    achievements: [
      'Led team of 12 engineers at Google',
      'Published 5 research papers',
      'Mentored 100+ students'
    ]
  },
  {
    id: 'MENTOR002',
    name: 'Dr. Ayesha Malik',
    avatar: '',
    title: 'AI Research Scientist',
    company: 'Meta',
    expertise: ['Machine Learning', 'Deep Learning', 'Python', 'Research'],
    rating: 5.0,
    reviewCount: 64,
    totalSessions: 98,
    hourlyRate: 7000,
    availability: 'available',
    location: 'Lahore, Pakistan',
    languages: ['English', 'Urdu', 'Punjabi'],
    bio: 'PhD in AI from Stanford. Currently working on cutting-edge ML models at Meta. Love teaching complex concepts in simple ways.',
    verified: true,
    yearsOfExperience: 10,
    education: 'PhD AI, Stanford University',
    achievements: [
      'Published 15+ papers in top AI conferences',
      'Speaker at NeurIPS 2023',
      'Won Best Paper Award at ICML'
    ]
  },
  {
    id: 'MENTOR003',
    name: 'Usman Ahmed',
    avatar: '',
    title: 'Lead UI/UX Designer',
    company: 'Spotify',
    expertise: ['UI/UX Design', 'Figma', 'Product Design', 'User Research'],
    rating: 4.8,
    reviewCount: 52,
    totalSessions: 89,
    hourlyRate: 4500,
    availability: 'busy',
    location: 'Karachi, Pakistan',
    languages: ['English', 'Urdu'],
    bio: '6 years designing products used by millions. Specialized in creating intuitive user experiences and mentoring aspiring designers.',
    verified: true,
    yearsOfExperience: 6,
    education: 'BFA Design, NCA Lahore',
    achievements: [
      'Redesigned Spotify mobile app',
      'Won Awwwards Site of the Year',
      'Mentored 50+ designers'
    ]
  },
  {
    id: 'MENTOR004',
    name: 'Hina Tariq',
    avatar: '',
    title: 'DevOps Engineer',
    company: 'Amazon',
    expertise: ['DevOps', 'AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    rating: 4.7,
    reviewCount: 41,
    totalSessions: 67,
    hourlyRate: 5500,
    availability: 'available',
    location: 'Islamabad, Pakistan',
    languages: ['English', 'Urdu'],
    bio: 'DevOps expert with 7 years at Amazon. Help students understand cloud infrastructure and automation. Certified AWS Solutions Architect.',
    verified: true,
    yearsOfExperience: 7,
    education: 'BS Software Engineering, FAST',
    achievements: [
      'AWS Certified Solutions Architect',
      'Reduced deployment time by 70% at Amazon',
      'Speaker at AWS Summit'
    ]
  },
  {
    id: 'MENTOR005',
    name: 'Fahad Iqbal',
    avatar: '',
    title: 'Cybersecurity Consultant',
    company: 'Deloitte',
    expertise: ['Cybersecurity', 'Penetration Testing', 'Network Security', 'Ethical Hacking'],
    rating: 4.9,
    reviewCount: 38,
    totalSessions: 72,
    hourlyRate: 6000,
    availability: 'available',
    location: 'Rawalpindi, Pakistan',
    languages: ['English', 'Urdu'],
    bio: 'Cybersecurity professional with CEH and OSCP certifications. Passionate about teaching security best practices and ethical hacking.',
    verified: true,
    yearsOfExperience: 9,
    education: 'MS Cybersecurity, NUST',
    achievements: [
      'CEH and OSCP certified',
      'Found vulnerabilities in Fortune 500 companies',
      'Trained 200+ security professionals'
    ]
  }
];

// Sample sessions
export const sessionsData: MentorshipSession[] = [];
