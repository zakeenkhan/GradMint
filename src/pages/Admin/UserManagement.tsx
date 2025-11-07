import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  User as UserIcon,
  Building
} from 'lucide-react';
import BackButton from '../../components/common/BackButton';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'company';
  status: 'active' | 'suspended' | 'pending';
  joinDate: string;
  lastActive: string;
  verified: boolean;
  city: string;
  university?: string;
  companyName?: string;
}

const UserManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<'all' | 'student' | 'company'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'suspended' | 'pending'>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserModal, setShowUserModal] = useState(false);

  const [users] = useState<User[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'student',
      status: 'active',
      joinDate: '2024-01-15',
      lastActive: '2024-01-20',
      verified: true,
      city: 'Islamabad',
      university: 'NUST'
    },
    {
      id: '2',
      name: 'TechCorp',
      email: 'hr@techcorp.com',
      role: 'company',
      status: 'pending',
      joinDate: '2024-01-18',
      lastActive: '2024-01-19',
      verified: false,
      city: 'Karachi',
      companyName: 'TechCorp Solutions'
    },
    {
      id: '3',
      name: 'Sarah Ahmed',
      email: 'sarah@example.com',
      role: 'student',
      status: 'suspended',
      joinDate: '2024-01-10',
      lastActive: '2024-01-17',
      verified: true,
      city: 'Lahore',
      university: 'FAST'
    },
    {
      id: '4',
      name: 'InnovateLab',
      email: 'contact@innovatelab.com',
      role: 'company',
      status: 'active',
      joinDate: '2024-01-05',
      lastActive: '2024-01-20',
      verified: true,
      city: 'Islamabad',
      companyName: 'InnovateLab Pvt Ltd'
    }
  ]);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleUserAction = (userId: string, action: 'suspend' | 'activate' | 'verify') => {
    console.log(`${action} user ${userId}`);
    // Implement user action logic here
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <BackButton to="/admin" className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <UserIcon className="w-8 h-8 text-mint-600 mr-3" />
                User Management
              </h1>
              <p className="text-gray-600 mt-2">Manage users, suspend accounts, and verify profiles</p>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow mb-6 p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-mint-500 focus:border-transparent"
              />
            </div>

            {/* Role Filter */}
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-mint-500 focus:border-transparent"
            >
              <option value="all">All Roles</option>
              <option value="student">Students</option>
              <option value="company">Companies</option>
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-mint-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="pending">Pending</option>
            </select>

            {/* Export Button */}
            <button className="px-4 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors">
              Export Data
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Join Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Active
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            user.role === 'company' ? 'bg-blue-100' : 'bg-mint-100'
                          }`}>
                            {user.role === 'company' ? (
                              <Building className="w-5 h-5 text-blue-600" />
                            ) : (
                              <UserIcon className="w-5 h-5 text-mint-600" />
                            )}
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 flex items-center">
                            {user.name}
                            {user.verified && (
                              <CheckCircle className="w-4 h-4 text-green-500 ml-2" />
                            )}
                          </div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                          <div className="text-xs text-gray-400">
                            {user.role === 'student' ? user.university : user.companyName} • {user.city}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.role === 'company' ? 'bg-blue-100 text-blue-800' : 'bg-mint-100 text-mint-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(user.status)}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(user.joinDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(user.lastActive).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setSelectedUser(user);
                            setShowUserModal(true);
                          }}
                          className="text-mint-600 hover:text-mint-900"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {user.status === 'active' ? (
                          <button
                            onClick={() => handleUserAction(user.id, 'suspend')}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Ban className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUserAction(user.id, 'activate')}
                            className="text-green-600 hover:text-green-900"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        {!user.verified && (
                          <button
                            onClick={() => handleUserAction(user.id, 'verify')}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Details Modal */}
        {showUserModal && selectedUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">User Details</h3>
                  <button
                    onClick={() => setShowUserModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Basic Info */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Basic Information</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-500">Name</label>
                        <p className="text-sm font-medium text-gray-900">{selectedUser.name}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Email</label>
                        <p className="text-sm font-medium text-gray-900">{selectedUser.email}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Role</label>
                        <p className="text-sm font-medium text-gray-900 capitalize">{selectedUser.role}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">City</label>
                        <p className="text-sm font-medium text-gray-900">{selectedUser.city}</p>
                      </div>
                    </div>
                  </div>

                  {/* Role Specific Info */}
                  {selectedUser.role === 'student' && selectedUser.university && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Academic Information</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm text-gray-500">University</label>
                          <p className="text-sm font-medium text-gray-900">{selectedUser.university}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedUser.role === 'company' && selectedUser.companyName && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Company Information</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm text-gray-500">Company Name</label>
                          <p className="text-sm font-medium text-gray-900">{selectedUser.companyName}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Account Status */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Account Status</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-500">Status</label>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedUser.status)}`}>
                          {selectedUser.status}
                        </span>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Verified</label>
                        <p className="text-sm font-medium text-gray-900">
                          {selectedUser.verified ? 'Yes' : 'No'}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Join Date</label>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(selectedUser.joinDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Last Active</label>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(selectedUser.lastActive).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3 pt-4 border-t">
                    {selectedUser.status === 'active' ? (
                      <button
                        onClick={() => {
                          handleUserAction(selectedUser.id, 'suspend');
                          setShowUserModal(false);
                        }}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Suspend User
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          handleUserAction(selectedUser.id, 'activate');
                          setShowUserModal(false);
                        }}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Activate User
                      </button>
                    )}
                    {!selectedUser.verified && (
                      <button
                        onClick={() => {
                          handleUserAction(selectedUser.id, 'verify');
                          setShowUserModal(false);
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Verify User
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;
