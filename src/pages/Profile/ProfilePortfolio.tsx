import React, { useRef, useState } from 'react';
import BackButton from '../../components/BackButton';
import ProfileHero from '../../components/Profile/ProfileHero';
import CertificatesProofs from '../../components/Profile/CertificatesProofs';
import PortfolioLinks from '../../components/Profile/PortfolioLinks';
import WalletSummary from '../../components/Profile/WalletSummary';
import PrivacyControls from '../../components/Profile/PrivacyControls';

// Types
interface ProfileData {
  name: string;
  location: string;
  bio: string;
  email: string;
  phone: string;
  avatar?: string;
  skills: string[];
  isPublic: boolean;
  linkedinUrl?: string;
  portfolioUrl?: string;
  githubUrl?: string;
}

interface Certificate {
  id: string;
  courseTitle: string;
  issueDate: string;
  verificationHash: string;
  verificationUrl: string;
  isPublic: boolean;
}

interface TaskProof {
  id: string;
  taskTitle: string;
  description: string;
  payout: number;
  completionDate: string;
  reviewStatus: 'approved' | 'pending' | 'revision';
  submissionUrl?: string;
  reviewerNotes?: string;
  userNotes?: string;
  isPublic: boolean;
}

interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  liveUrl?: string;
  githubUrl?: string;
  completionDate: string;
  isPublic: boolean;
}

interface CVVersion {
  id: string;
  fileName: string;
  uploadDate: string;
  fileUrl: string;
  version: number;
}

const ProfilePortfolio: React.FC = () => {
  const [showCompanyPreview, setShowCompanyPreview] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  // Profile Data
  const [profileData, setProfileData] = useState<ProfileData>({
    name: 'John Doe',
    location: 'Islamabad, Pakistan',
    bio: 'Passionate full-stack developer with expertise in React, Node.js, and cloud technologies. Love building scalable applications and learning new technologies.',
    email: 'john.doe@example.com',
    phone: '+92 300 1234567',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'MongoDB'],
    isPublic: false,
    linkedinUrl: 'https://linkedin.com/in/johndoe',
    portfolioUrl: 'https://johndoe.dev',
    githubUrl: 'https://github.com/johndoe'
  });

  // Certificates
  const [certificates, setCertificates] = useState<Certificate[]>([
    {
      id: 'CERT001',
      courseTitle: 'Advanced React Development',
      issueDate: '2024-10-15',
      verificationHash: '0x7a8f9e3d2c1b4a5e6f7g8h9i0j1k2l3m',
      verificationUrl: 'https://gradmint.com/verify/CERT001',
      isPublic: true
    },
    {
      id: 'CERT002',
      courseTitle: 'Full Stack Web Development',
      issueDate: '2024-09-20',
      verificationHash: '0x1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q',
      verificationUrl: 'https://gradmint.com/verify/CERT002',
      isPublic: true
    }
  ]);

  // Task Proofs
  const [taskProofs, setTaskProofs] = useState<TaskProof[]>([
    {
      id: 'TASK001',
      taskTitle: 'E-commerce Dashboard UI',
      description: 'Built responsive dashboard with real-time analytics',
      payout: 8000,
      completionDate: '2024-10-20',
      reviewStatus: 'approved',
      submissionUrl: 'https://github.com/johndoe/ecommerce-dashboard',
      reviewerNotes: 'Excellent work! Clean code and great UI/UX.',
      userNotes: 'Implemented the entire analytics module and real-time updates',
      isPublic: true
    },
    {
      id: 'TASK002',
      taskTitle: 'API Integration for Mobile App',
      description: 'Integrated REST APIs with authentication',
      payout: 6000,
      completionDate: '2024-10-10',
      reviewStatus: 'approved',
      reviewerNotes: 'Good implementation of error handling',
      isPublic: true
    }
  ]);

  // Projects
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 'PROJ001',
      title: 'Task Management System',
      description: 'Full-stack task management app with real-time collaboration',
      liveUrl: 'https://taskmanager-demo.com',
      githubUrl: 'https://github.com/johndoe/task-manager',
      completionDate: '2024-09-15',
      isPublic: true
    },
    {
      id: 'PROJ002',
      title: 'Weather Forecast App',
      description: 'React app with weather API integration',
      liveUrl: 'https://weather-app-demo.com',
      githubUrl: 'https://github.com/johndoe/weather-app',
      completionDate: '2024-08-20',
      isPublic: true
    }
  ]);

  // CV Versions
  const [cvVersions, setCvVersions] = useState<CVVersion[]>([
    {
      id: 'CV001',
      fileName: 'John_Doe_Resume_2024.pdf',
      uploadDate: '2024-10-25',
      fileUrl: '/downloads/cv-latest.pdf',
      version: 2
    },
    {
      id: 'CV002',
      fileName: 'John_Doe_Resume_Sept2024.pdf',
      uploadDate: '2024-09-15',
      fileUrl: '/downloads/cv-sept.pdf',
      version: 1
    }
  ]);

  // Wallet Data
  const [walletData] = useState({
    totalEarned: 45000,
    availableBalance: 12000,
    pendingPayouts: 8000,
    transactions: [
      {
        id: 'TXN001',
        description: 'E-commerce Dashboard Task Payment',
        amount: 8000,
        date: '2024-10-20',
        type: 'credit' as const,
        status: 'completed' as const
      },
      {
        id: 'TXN002',
        description: 'API Integration Task Payment',
        amount: 6000,
        date: '2024-10-10',
        type: 'credit' as const,
        status: 'completed' as const
      },
      {
        id: 'TXN003',
        description: 'Withdrawal to JazzCash',
        amount: 5000,
        date: '2024-10-05',
        type: 'debit' as const,
        status: 'completed' as const
      }
    ]
  });

  // Calculate profile completeness
  const calculateCompleteness = () => {
    let score = 0;
    if (profileData.name) score += 10;
    if (profileData.bio) score += 10;
    if (profileData.email) score += 10;
    if (profileData.phone) score += 10;
    if (profileData.skills.length > 0) score += 10;
    if (certificates.length > 0) score += 15;
    if (taskProofs.length > 0) score += 15;
    if (profileData.githubUrl) score += 10;
    if (cvVersions.length > 0) score += 10;
    return score;
  };

  const completeness = calculateCompleteness();
  const completedTasks = taskProofs.filter(t => t.reviewStatus === 'approved').length;
  const completedProjects = projects.length;

  // Handlers
  const persistProfile = (next: ProfileData) => {
    setProfileData(next);
    try { localStorage.setItem('portfolioProfile', JSON.stringify(next)); } catch { /* noop */ }
  };

  const handleAvatarClick = () => avatarInputRef.current?.click();
  const handleAvatarSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    persistProfile({ ...profileData, avatar: url });
    e.currentTarget.value = '';
  };

  const handleAddProof = (type: 'certificate' | 'task' | 'project') => {
    if (type === 'certificate') {
      const title = window.prompt('Certificate title?');
      if (!title) return;
      const cert: Certificate = {
        id: `CERT${Date.now()}`,
        courseTitle: title,
        issueDate: new Date().toISOString(),
        verificationHash: Math.random().toString(36).slice(2),
        verificationUrl: '#',
        isPublic: true
      };
      setCertificates(prev => [cert, ...prev]);
    } else if (type === 'task') {
      const title = window.prompt('Task title?');
      if (!title) return;
      const payoutStr = window.prompt('Payout (PKR)?', '0') || '0';
      const task: TaskProof = {
        id: `TASK${Date.now()}`,
        taskTitle: title,
        description: 'Added from portfolio',
        payout: Number(payoutStr) || 0,
        completionDate: new Date().toISOString(),
        reviewStatus: 'approved',
        isPublic: true
      };
      setTaskProofs(prev => [task, ...prev]);
    } else {
      const title = window.prompt('Project title?');
      if (!title) return;
      const liveUrl = window.prompt('Live URL (optional)') || undefined;
      const githubUrl = window.prompt('GitHub URL (optional)') || undefined;
      const project: Project = {
        id: `PROJ${Date.now()}`,
        title,
        description: 'Added from portfolio',
        liveUrl,
        githubUrl,
        completionDate: new Date().toISOString(),
        isPublic: true
      };
      setProjects(prev => [project, ...prev]);
    }
  };

  const handleDelete = (type: 'certificate' | 'task' | 'project', id: string) => {
    if (!window.confirm('Delete this item?')) return;
    if (type === 'certificate') setCertificates(prev => prev.filter(c => c.id !== id));
    if (type === 'task') setTaskProofs(prev => prev.filter(t => t.id !== id));
    if (type === 'project') setProjects(prev => prev.filter(p => p.id !== id));
  };
  const handleToggleVisibility = (type: 'certificate' | 'task' | 'project', id: string) => {
    if (type === 'certificate') {
      setCertificates(certs => certs.map(c => 
        c.id === id ? { ...c, isPublic: !c.isPublic } : c
      ));
    } else if (type === 'task') {
      setTaskProofs(tasks => tasks.map(t => 
        t.id === id ? { ...t, isPublic: !t.isPublic } : t
      ));
    } else if (type === 'project') {
      setProjects(projs => projs.map(p => 
        p.id === id ? { ...p, isPublic: !p.isPublic } : p
      ));
    }
  };

  const handleUpdateNotes = (taskId: string, notes: string) => {
    setTaskProofs(tasks => tasks.map(t => 
      t.id === taskId ? { ...t, userNotes: notes } : t
    ));
  };

  const handleToggleProfileVisibility = () => {
    setProfileData(prev => ({ ...prev, isPublic: !prev.isPublic }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <BackButton fallbackPath="/" />
          <div className="flex items-center justify-between mt-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Profile & Portfolio</h1>
              <p className="text-gray-600 mt-1">
                {showCompanyPreview 
                  ? 'This is what employers see — make public to be visible.'
                  : 'Manage your professional portfolio and showcase your work'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Profile Hero */}
          <ProfileHero
            name={profileData.name}
            location={profileData.location}
            bio={profileData.bio}
            email={showCompanyPreview ? '***@***.com' : profileData.email}
            phone={showCompanyPreview ? '+92 ***-*******' : profileData.phone}
            avatar={profileData.avatar}
            skills={profileData.skills}
            completeness={completeness}
            isPublic={profileData.isPublic}
            onEdit={() => setShowEditProfile(true)}
            onAvatarChange={handleAvatarClick}
          />
          <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarSelected} />

          {/* Edit Profile Panel */}
          {showEditProfile && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Profile</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input className="w-full px-4 py-2 border rounded-lg" value={profileData.name} onChange={(e)=>persistProfile({...profileData,name:e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input className="w-full px-4 py-2 border rounded-lg" value={profileData.location} onChange={(e)=>persistProfile({...profileData,location:e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-2 border rounded-lg" value={profileData.email} onChange={(e)=>persistProfile({...profileData,email:e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input type="tel" className="w-full px-4 py-2 border rounded-lg" value={profileData.phone} onChange={(e)=>persistProfile({...profileData,phone:e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                  <textarea className="w-full px-4 py-2 border rounded-lg" rows={4} value={profileData.bio} onChange={(e)=>persistProfile({...profileData,bio:e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Skills (comma separated)</label>
                  <input className="w-full px-4 py-2 border rounded-lg" value={profileData.skills.join(', ')} onChange={(e)=>persistProfile({...profileData,skills:e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} />
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={()=>setShowEditProfile(false)} className="px-4 py-2 bg-mint-600 text-white rounded-lg">Save</button>
                <button onClick={()=>setShowEditProfile(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
              </div>
            </div>
          )}

          {/* Privacy Controls */}
          <PrivacyControls
            isProfilePublic={profileData.isPublic}
            onToggleProfileVisibility={handleToggleProfileVisibility}
            showCompanyPreview={showCompanyPreview}
            onToggleCompanyPreview={() => setShowCompanyPreview(!showCompanyPreview)}
            completedTasks={completedTasks}
            completedProjects={completedProjects}
          />

          {/* Certificates & Proofs */}
          <CertificatesProofs
            certificates={certificates.filter(c => !showCompanyPreview || c.isPublic)}
            taskProofs={taskProofs.filter(t => !showCompanyPreview || t.isPublic)}
            projects={projects.filter(p => !showCompanyPreview || p.isPublic)}
            onToggleVisibility={handleToggleVisibility}
            onAddProof={handleAddProof}
            onUpdateNotes={handleUpdateNotes}
            onDelete={handleDelete}
          />

          {/* Portfolio Links */}
          <PortfolioLinks
            linkedinUrl={profileData.linkedinUrl}
            portfolioUrl={profileData.portfolioUrl}
            githubUrl={profileData.githubUrl}
            cvVersions={cvVersions}
            onUpdateLinks={(linkedin, portfolio, github) => {
              persistProfile({ ...profileData, linkedinUrl: linkedin, portfolioUrl: portfolio, githubUrl: github });
            }}
            onUploadCV={(file) => {
              const nextVersion = (cvVersions[0]?.version || 0) + 1;
              const newCV: CVVersion = {
                id: `CV${Date.now()}`,
                fileName: file.name,
                uploadDate: new Date().toISOString(),
                fileUrl: URL.createObjectURL(file),
                version: nextVersion
              };
              setCvVersions(prev => [newCV, ...prev]);
            }}
            onDownloadCV={(cvId) => {
              const cv = cvVersions.find(c => c.id === cvId);
              if (cv) window.open(cv.fileUrl, '_blank');
            }}
          />

          {/* Wallet Summary */}
          <WalletSummary
            totalEarned={walletData.totalEarned}
            availableBalance={walletData.availableBalance}
            pendingPayouts={walletData.pendingPayouts}
            recentTransactions={walletData.transactions}
            hideTransactions
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePortfolio;
