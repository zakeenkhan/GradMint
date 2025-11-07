// Task/Project data types and sample data for freelancer-style bidding

export interface Task {
  id: string;
  companyId: string;
  title: string;
  description: string;
  budget: {
    min: number;
    max: number;
  };
  duration: string; // e.g., "2 weeks", "1 month"
  skills: string[];
  postedDate: string;
  deadline: string;
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  bidsCount: number;
  category: string;
}

export interface Bid {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  amount: number;
  deliveryTime: string; // e.g., "7 days"
  proposal: string;
  submittedDate: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface TaskMessage {
  id: string;
  taskId: string;
  bidId: string;
  senderId: string;
  senderName: string;
  message: string;
  timestamp: string;
  isCompany: boolean;
}

// Sample tasks data
export const tasksData: Task[] = [
  {
    id: 'TASK001',
    companyId: 'COMP001',
    title: 'Build Responsive Landing Page',
    description: 'We need a modern, responsive landing page for our new SaaS product. Must include hero section, features, pricing, and contact form. Design will be provided in Figma.',
    budget: { min: 15000, max: 25000 },
    duration: '2 weeks',
    skills: ['React', 'Tailwind CSS', 'Responsive Design'],
    postedDate: '2024-11-01',
    deadline: '2024-11-20',
    status: 'open',
    bidsCount: 8,
    category: 'Web Development'
  },
  {
    id: 'TASK002',
    companyId: 'COMP001',
    title: 'API Integration for Mobile App',
    description: 'Integrate REST APIs into our existing React Native mobile app. Need to connect payment gateway, user authentication, and data sync features.',
    budget: { min: 20000, max: 35000 },
    duration: '3 weeks',
    skills: ['React Native', 'REST API', 'JavaScript'],
    postedDate: '2024-10-28',
    deadline: '2024-11-25',
    status: 'open',
    bidsCount: 12,
    category: 'Mobile Development'
  },
  {
    id: 'TASK003',
    companyId: 'COMP002',
    title: 'Security Audit Report',
    description: 'Conduct a comprehensive security audit of our web application and provide detailed report with recommendations.',
    budget: { min: 30000, max: 50000 },
    duration: '1 month',
    skills: ['Cybersecurity', 'Penetration Testing', 'OWASP'],
    postedDate: '2024-10-25',
    deadline: '2024-12-01',
    status: 'open',
    bidsCount: 5,
    category: 'Cybersecurity'
  },
  {
    id: 'TASK004',
    companyId: 'COMP003',
    title: 'UI/UX Design for Dashboard',
    description: 'Design a clean and intuitive admin dashboard for our analytics platform. Need wireframes, mockups, and final designs in Figma.',
    budget: { min: 18000, max: 30000 },
    duration: '2 weeks',
    skills: ['Figma', 'UI/UX Design', 'Prototyping'],
    postedDate: '2024-11-02',
    deadline: '2024-11-22',
    status: 'open',
    bidsCount: 15,
    category: 'UI/UX Design'
  },
  {
    id: 'TASK005',
    companyId: 'COMP004',
    title: 'Machine Learning Model Training',
    description: 'Train and optimize a classification model for customer churn prediction. Dataset will be provided.',
    budget: { min: 40000, max: 60000 },
    duration: '1 month',
    skills: ['Python', 'TensorFlow', 'Machine Learning'],
    postedDate: '2024-10-30',
    deadline: '2024-12-05',
    status: 'open',
    bidsCount: 6,
    category: 'AI & Machine Learning'
  }
];

// Sample bids data
export const bidsData: Bid[] = [
  {
    id: 'BID001',
    taskId: 'TASK001',
    userId: 'USER001',
    userName: 'Ahmed Khan',
    amount: 18000,
    deliveryTime: '10 days',
    proposal: 'I have 3+ years of experience building responsive landing pages with React and Tailwind. I can deliver a pixel-perfect implementation of your Figma design with smooth animations and optimized performance.',
    submittedDate: '2024-11-02',
    status: 'pending'
  },
  {
    id: 'BID002',
    taskId: 'TASK001',
    userId: 'USER002',
    userName: 'Sara Ali',
    amount: 22000,
    deliveryTime: '12 days',
    proposal: 'Hello! I specialize in creating modern, conversion-optimized landing pages. I will ensure your page is fully responsive, SEO-friendly, and loads fast. Portfolio available upon request.',
    submittedDate: '2024-11-03',
    status: 'pending'
  }
];

// Sample messages data
export const messagesData: TaskMessage[] = [];
