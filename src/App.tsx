import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Layout/Header';
import ScrollToTop from './components/ScrollToTop';
import Footer from './components/Layout/Footer';
import Landing from './pages/Landing';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Tasks from './pages/Tasks';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

// Import new components
import Learning from './pages/Learning';
import AIAssessment from './pages/Assessment';
import LearningWorkspace from './pages/Courses/LearningWorkspaceSimple';
import CourseDetail from './pages/Courses/CourseDetail';
import PaymentSystem from './pages/Payment/PaymentSystem';
import UserProfile from './pages/Profile/UserProfile';
import ProfilePortfolio from './pages/Profile/ProfilePortfolio';
import EarningLanding from './pages/Earning/EarningLanding';
import EvaluationTest from './pages/Earning/EvaluationTest';
import TaskMarketplace from './pages/Earning/TaskMarketplaceFixed';
import WalletDashboard from './pages/Wallet/WalletDashboard';
import CompanyDashboard from './pages/Company/CompanyDashboard';
import CompanyLanding from './pages/Company/CompanyLanding';
import CompanyHomeLanding from './pages/Company/CompanyHomeLanding';
import CompanyDetail from './pages/Company/CompanyDetail';
import CompanyApply from './pages/Company/CompanyApply';
import PostTask from './pages/Company/PostTask';
import PostJob from './pages/Company/PostJob';
import TaskMessages from './pages/Company/TaskMessages';
import CompanyRoute from './components/CompanyRoute';
import CertificateSystem from './pages/Certificates/CertificateSystem';
import CommunityHub from './pages/Community/CommunityHub';
import ForumDiscussion from './pages/Community/ForumDiscussion';
import MentorshipDetail from './pages/Community/MentorshipDetail';

// Admin Components
import { AdminDashboard, UserManagement, CompanyVerification } from './pages/Admin';
import AdminCompanyPanel from './pages/Admin/AdminCompanyPanel';

// ChatBot Component
import ChatBot from './components/ChatBot/ChatBot';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Header />
          <ScrollToTop />
          <main className="flex-1 pt-16">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Assessment Routes - Protected */}
              <Route 
                path="/assessment" 
                element={
                  <PrivateRoute>
                    <AIAssessment />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/ai-assessment" 
                element={
                  <PrivateRoute>
                    <AIAssessment />
                  </PrivateRoute>
                } 
              />
              
              {/* Learning Routes - Protected */}
              <Route 
                path="/learning" 
                element={
                  <PrivateRoute>
                    <Learning />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/courses" 
                element={
                  <PrivateRoute>
                    <Courses />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/course-detail/:courseId" 
                element={
                  <PrivateRoute>
                    <CourseDetail />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/payment/:courseId" 
                element={
                  <PrivateRoute>
                    <PaymentSystem />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/courses/:courseId/lesson/:lessonId" 
                element={
                  <PrivateRoute>
                    <LearningWorkspace />
                  </PrivateRoute>
                } 
              />
              
              {/* Earning Routes - Protected */}
              <Route 
                path="/earning" 
                element={
                  <PrivateRoute>
                    <EarningLanding />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/earning/evaluation" 
                element={
                  <PrivateRoute>
                    <EvaluationTest />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/earning/marketplace" 
                element={
                  <PrivateRoute>
                    <TaskMarketplace />
                  </PrivateRoute>
                } 
              />
              <Route
                path="/tasks"
                element={
                  <PrivateRoute>
                    <Tasks />
                  </PrivateRoute>
                }
              />
            
              {/* Company Routes - Protected */}
              <Route 
                path="/company/home" 
                element={
                  <PrivateRoute>
                    <CompanyRoute>
                      <CompanyHomeLanding />
                    </CompanyRoute>
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/companies" 
                element={
                  <PrivateRoute>
                    <CompanyLanding />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/company/:companyId" 
                element={
                  <PrivateRoute>
                    <CompanyDetail />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/company/:companyId/apply/:roleId" 
                element={
                  <PrivateRoute>
                    <CompanyApply />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/company/dashboard" 
                element={
                  <PrivateRoute>
                    <CompanyDashboard />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/company/post-task" 
                element={
                  <PrivateRoute>
                    <PostTask />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/company/post-job" 
                element={
                  <PrivateRoute>
                    <PostJob />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/company/task/:taskId/bid/:bidId/messages" 
                element={
                  <PrivateRoute>
                    <TaskMessages />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/companies/applicants" 
                element={
                  <PrivateRoute>
                    <CompanyDashboard />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/companies/job-post" 
                element={
                  <PrivateRoute>
                    <CompanyDashboard />
                  </PrivateRoute>
                } 
              />
              
              {/* Community Routes - Protected */}
              <Route 
                path="/community" 
                element={
                  <PrivateRoute>
                    <CommunityHub />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/community/mentorship" 
                element={
                  <PrivateRoute>
                    <CommunityHub />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/community/forums" 
                element={
                  <PrivateRoute>
                    <CommunityHub />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/community/discussion/:postId" 
                element={
                  <PrivateRoute>
                    <ForumDiscussion />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/community/mentor/:mentorId" 
                element={
                  <PrivateRoute>
                    <MentorshipDetail />
                  </PrivateRoute>
                } 
              />
              
              {/* Admin Routes - Protected */}
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/companies"
                element={
                  <AdminRoute>
                    <AdminCompanyPanel />
                  </AdminRoute>
                }
              />
              <Route 
                path="/admin/users" 
                element={
                  <AdminRoute>
                    <UserManagement />
                  </AdminRoute>
                } 
              />
              <Route 
                path="/admin/companies" 
                element={
                  <AdminRoute>
                    <CompanyVerification />
                  </AdminRoute>
                } 
              />
              
              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/wallet"
                element={
                  <PrivateRoute>
                    <WalletDashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/certificates"
                element={
                  <PrivateRoute>
                    <CertificateSystem />
                  </PrivateRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <PrivateRoute>
                    <UserProfile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/portfolio"
                element={
                  <PrivateRoute>
                    <ProfilePortfolio />
                  </PrivateRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
          {/* Global ChatBot - appears on all pages */}
          <ChatBot />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
