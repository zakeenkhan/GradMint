import { LoginCredentials, RegisterData, User } from '../types';

interface AuthResponse {
  user: User;
  token: string;
}

// LocalStorage keys
const USERS_KEY = 'gradmint_users';
const DEMO_USERS_KEY = 'gradmint_demo_users_initialized';

// Initialize demo users on first load
const initializeDemoUsers = () => {
  if (localStorage.getItem(DEMO_USERS_KEY)) return;
  
  const demoUsers = [
    {
      id: 'demo-student-1',
      email: 'student@demo.com',
      password: 'demo123',
      name: 'Demo Student',
      role: 'student' as const,
      city: 'Islamabad',
      university: 'NUST',
      degree: 'Computer Science',
      gradYear: 2024,
      passedSkills: ['React', 'TypeScript', 'Node.js'],
      profileCompleteScore: 85,
      isVerified: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 'demo-company-1',
      email: 'company@demo.com',
      password: 'demo123',
      name: 'Demo Company',
      role: 'company' as const,
      city: 'Islamabad',
      profileCompleteScore: 90,
      isVerified: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];
  
  localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers));
  localStorage.setItem(DEMO_USERS_KEY, 'true');
};

// Get all users from localStorage
const getUsers = (): any[] => {
  initializeDemoUsers();
  const usersJson = localStorage.getItem(USERS_KEY);
  return usersJson ? JSON.parse(usersJson) : [];
};

// Save users to localStorage
const saveUsers = (users: any[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Generate a simple token
const generateToken = (userId: string): string => {
  return `token_${userId}_${Date.now()}`;
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getUsers();
        const user = users.find(
          u => u.email === credentials.email && u.password === credentials.password
        );
        
        if (!user) {
          reject(new Error('Invalid email or password'));
          return;
        }
        
        const { password, ...userWithoutPassword } = user;
        const token = generateToken(user.id);
        
        resolve({
          user: userWithoutPassword as User,
          token
        });
      }, 500); // Simulate network delay
    });
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getUsers();
        
        // Check if email already exists
        if (users.some(u => u.email === data.email)) {
          reject(new Error('Email already registered'));
          return;
        }
        
        // Create new user
        const newUser = {
          id: `user_${Date.now()}`,
          ...data,
          profileCompleteScore: 20,
          isVerified: true, // Auto-verify for demo
          passedSkills: [],
          createdAt: new Date(),
          updatedAt: new Date()
        };
        
        users.push(newUser);
        saveUsers(users);
        
        const { password, ...userWithoutPassword } = newUser;
        const token = generateToken(newUser.id);
        
        resolve({
          user: userWithoutPassword as User,
          token
        });
      }, 500);
    });
  },

  async logout(): Promise<void> {
    return Promise.resolve();
  },

  async verifyEmail(userId: string, code: string): Promise<void> {
    return Promise.resolve();
  },

  async forgotPassword(email: string): Promise<void> {
    return Promise.resolve();
  },

  async resetPassword(token: string, newPassword: string): Promise<void> {
    return Promise.resolve();
  },

  async getCurrentUser(): Promise<User> {
    const userStr = localStorage.getItem('user');
    if (!userStr) throw new Error('No user found');
    return JSON.parse(userStr);
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userStr = localStorage.getItem('user');
        if (!userStr) throw new Error('No user found');
        
        const currentUser = JSON.parse(userStr);
        const updatedUser = { ...currentUser, ...data };
        
        // Update in users list
        const users = getUsers();
        const userIndex = users.findIndex(u => u.id === updatedUser.id);
        if (userIndex !== -1) {
          users[userIndex] = { ...users[userIndex], ...data };
          saveUsers(users);
        }
        
        localStorage.setItem('user', JSON.stringify(updatedUser));
        resolve(updatedUser);
      }, 300);
    });
  },
};
