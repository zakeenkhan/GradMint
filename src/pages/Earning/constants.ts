// Design System Constants for Task Marketplace

export const COLORS = {
  primary: '#00C896',
  primaryDark: '#00A076',
  navy: '#071952',
  white: '#FFFFFF',
  gray: '#F1F5F9',
  grayDark: '#64748B',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
} as const;

export const GRADIENTS = {
  primary: 'from-[#00C896] to-[#00A076]',
  blue: 'from-blue-500 to-cyan-500',
  purple: 'from-purple-500 to-indigo-500',
  pink: 'from-pink-500 to-rose-500',
  green: 'from-green-500 to-emerald-500',
  amber: 'from-amber-500 to-orange-500',
  teal: 'from-teal-500 to-cyan-500',
  indigo: 'from-indigo-500 to-purple-500',
} as const;

export const FONTS = {
  heading: "font-['Poppins']",
  body: "font-['Inter']",
} as const;

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
} as const;

export const TASK_STATUS = {
  LOCKED: 'locked',
  CURRENT: 'current',
  IN_PROGRESS: 'inProgress',
  SUBMITTED: 'submitted',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

export const SKILL_LEVELS = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
} as const;

export const MESSAGE_TYPES = {
  REVIEWER: 'reviewer',
  USER: 'user',
  SYSTEM: 'system',
} as const;

export const MICROCOPY = {
  LOCKED_TASK: 'Complete the previous task to unlock this one.',
  EVALUATION_PROMPT: 'Show us what you know before you earn!',
  TASK_WARNING: 'Keep this window open — focus matters.',
  SUBMISSION_SUCCESS: 'Submission received — under review.',
  APPROVAL: 'Congratulations! Task approved and payout credited.',
  FOCUS_WARNING_1: '⚠️ Warning: Please do not switch windows during the task. Next switch will result in task failure.',
  FOCUS_WARNING_2: '❌ Task Failed: You switched windows multiple times. Please try again.',
  POLICY_WARNING: '⚠️ Do not minimize or leave this window during active tasks. Repeated focus loss may trigger account review.',
} as const;

export const ROUTES = {
  MARKETPLACE: '/earning/marketplace',
  EVALUATION: '/earning/evaluation',
  EARNING_LANDING: '/earning',
} as const;

// Task configuration
export const TASK_CONFIG = {
  TOTAL_TASKS: 20,
  PROJECT_START_INDEX: 16,
  BASE_PAYOUT: 5000,
  PAYOUT_INCREMENT: 500,
  PROJECT_BASE_PAYOUT: 20000,
  PROJECT_PAYOUT_INCREMENT: 5000,
} as const;

// Focus tracking configuration
export const FOCUS_CONFIG = {
  MAX_WARNINGS: 2,
  WARNING_THRESHOLD: 1,
} as const;

// Animation variants for framer-motion
export const ANIMATION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  slideInRight: {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
  },
  scale: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.8 },
  },
  pulse: {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        repeat: Infinity,
        duration: 2,
      },
    },
  },
} as const;

// Wallet animation configuration
export const WALLET_ANIMATION = {
  DURATION: 2000,
  STEPS: 60,
} as const;

export default {
  COLORS,
  GRADIENTS,
  FONTS,
  ANIMATION_DURATION,
  TASK_STATUS,
  SKILL_LEVELS,
  MESSAGE_TYPES,
  MICROCOPY,
  ROUTES,
  TASK_CONFIG,
  FOCUS_CONFIG,
  ANIMATION_VARIANTS,
  WALLET_ANIMATION,
};
