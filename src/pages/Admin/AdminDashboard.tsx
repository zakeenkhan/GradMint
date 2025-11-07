import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Building, 
  BookOpen, 
  AlertTriangle, 
  DollarSign, 
  Award, 
  Activity, 
  BarChart3,
  Shield,
  FileText
} from 'lucide-react';
import BackButton from '../../components/common/BackButton';

interface AdminStats {
  totalUsers: number;
  totalCompanies: number;
  pendingVerifications: number;
  activeTasks: number;
  totalRevenue: number;
  certificatesIssued: number;
  pendingDisputes: number;
  coursesPublished: number;
}

const AdminDashboard: React.FC = () => {
  const [stats] = useState<AdminStats>({
    totalUsers: 1247,
    totalCompanies: 89,
    pendingVerifications: 12,
    activeTasks: 156,
    totalRevenue: 245000,
    certificatesIssued: 892,
    pendingDisputes: 3,
    coursesPublished: 45
  });

  const quickActions = [
    {
      title: 'User Management',
      description: 'Manage users, suspend accounts, verify profiles',
      icon: Users,
      href: '/admin/users',
      color: 'bg-blue-500'
    },
    {
      title: 'Company Verification',
      description: 'Review and verify company KYC documents',
      icon: Building,
      href: '/admin/companies',
      color: 'bg-green-500'
    },
    {
      title: 'Course Management',
      description: 'Create, edit and publish courses',
      icon: BookOpen,
      href: '/admin/courses',
      color: 'bg-purple-500'
    },
    {
      title: 'Task Moderation',
      description: 'Review tasks and resolve disputes',
      icon: AlertTriangle,
      href: '/admin/tasks',
      color: 'bg-orange-500'
    },
    {
      title: 'Payment Reports',
      description: 'View payments and commission reports',
      icon: DollarSign,
      href: '/admin/payments',
      color: 'bg-emerald-500'
    },
    {
      title: 'Certificates',
      description: 'Issue certificates and audit logs',
      icon: Award,
      href: '/admin/certificates',
      color: 'bg-yellow-500'
    },
    {
      title: 'Analytics',
      description: 'View platform analytics and KPIs',
      icon: BarChart3,
      href: '/admin/analytics',
      color: 'bg-indigo-500'
    },
    {
      title: 'Audit Logs',
      description: 'Review system audit logs and activities',
      icon: FileText,
      href: '/admin/audit',
      color: 'bg-gray-500'
    }
  ];

  const recentActivities = [
    { id: 1, type: 'user_registered', message: 'New user John Doe registered', time: '2 minutes ago' },
    { id: 2, type: 'company_verified', message: 'TechCorp verification approved', time: '15 minutes ago' },
    { id: 3, type: 'dispute_resolved', message: 'Task dispute #1234 resolved', time: '1 hour ago' },
    { id: 4, type: 'course_published', message: 'React Fundamentals course published', time: '2 hours ago' },
    { id: 5, type: 'payment_processed', message: 'Payment of PKR 15,000 processed', time: '3 hours ago' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <BackButton to="/" className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <Shield className="w-8 h-8 text-mint-600 mr-3" />
                Admin Dashboard
              </h1>
              <p className="text-gray-600 mt-2">Manage and monitor your platform</p>
            </div>
            <div className="text-sm text-gray-500">
              Last updated: {new Date().toLocaleString()}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Building className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Companies</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalCompanies}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Reviews</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pendingVerifications}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">PKR {stats.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickActions.map((action, index) => (
                <motion.a
                  key={action.title}
                  href={action.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6 block"
                >
                  <div className="flex items-start">
                    <div className={`p-3 rounded-lg ${action.color}`}>
                      <action.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">{action.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{action.description}</p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activities</h2>
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start">
                      <div className="p-2 bg-mint-100 rounded-full">
                        <Activity className="w-4 h-4 text-mint-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-gray-900">{activity.message}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Critical Alerts */}
            <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-red-800 mb-2">Critical Alerts</h3>
              <div className="space-y-2">
                <div className="text-sm text-red-700">
                  • {stats.pendingDisputes} disputes require resolution within 7 business days
                </div>
                <div className="text-sm text-red-700">
                  • {stats.pendingVerifications} companies pending KYC verification
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
