import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building, 
  CheckCircle, 
  Clock, 
  FileText, 
  Users, 
  UserCheck, 
  DollarSign, 
  Star,
  XCircle
} from 'lucide-react';

interface CompanyWorkflowStatusProps {
  currentStatus: 'new' | 'pending_verification' | 'verified' | 'active' | 'suspended';
  className?: string;
}

const CompanyWorkflowStatus: React.FC<CompanyWorkflowStatusProps> = ({ 
  currentStatus, 
  className = "" 
}) => {
  const workflowSteps = [
    {
      id: 'new',
      title: 'New Company',
      description: 'Company registration submitted',
      icon: Building,
      status: 'completed'
    },
    {
      id: 'pending_verification',
      title: 'Verification',
      description: 'KYC documents under review',
      icon: Clock,
      status: currentStatus === 'new' ? 'pending' : 'completed'
    },
    {
      id: 'verified',
      title: 'Verified Company',
      description: 'Company verified and approved',
      icon: CheckCircle,
      status: ['new', 'pending_verification'].includes(currentStatus) ? 'pending' : 'completed'
    },
    {
      id: 'active',
      title: 'Active Operations',
      description: 'Can post tasks and hire talent',
      icon: Users,
      status: ['new', 'pending_verification', 'verified'].includes(currentStatus) ? 'pending' : 'completed'
    }
  ];

  const getStepColor = (stepStatus: string, isCurrentStep: boolean) => {
    if (currentStatus === 'suspended') {
      return 'text-red-600 bg-red-100';
    }
    
    if (stepStatus === 'completed') {
      return 'text-green-600 bg-green-100';
    } else if (isCurrentStep) {
      return 'text-blue-600 bg-blue-100';
    } else {
      return 'text-gray-400 bg-gray-100';
    }
  };

  const getConnectorColor = (index: number) => {
    if (currentStatus === 'suspended') {
      return 'bg-red-200';
    }
    
    const step = workflowSteps[index];
    return step.status === 'completed' ? 'bg-green-300' : 'bg-gray-200';
  };

  if (currentStatus === 'suspended') {
    return (
      <div className={`bg-red-50 border border-red-200 rounded-lg p-4 ${className}`}>
        <div className="flex items-center">
          <div className="p-2 bg-red-100 rounded-full">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-medium text-red-900">Company Suspended</h3>
            <p className="text-sm text-red-700">
              Company operations have been suspended. Contact support for assistance.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg border border-gray-200 p-6 ${className}`}>
      <h3 className="text-lg font-medium text-gray-900 mb-6">Company Status</h3>
      
      <div className="space-y-6">
        {workflowSteps.map((step, index) => {
          const isCurrentStep = step.id === currentStatus;
          const StepIcon = step.icon;
          
          return (
            <div key={step.id} className="relative">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: isCurrentStep ? 1.1 : 1 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${getStepColor(step.status, isCurrentStep)}`}
                  >
                    <StepIcon className="w-5 h-5" />
                  </motion.div>
                </div>
                
                <div className="ml-4 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-medium ${
                      step.status === 'completed' ? 'text-gray-900' : 
                      isCurrentStep ? 'text-blue-900' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </h4>
                    {step.status === 'completed' && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                    {isCurrentStep && step.status !== 'completed' && (
                      <Clock className="w-4 h-4 text-blue-500" />
                    )}
                  </div>
                  <p className={`text-xs mt-1 ${
                    step.status === 'completed' ? 'text-gray-600' : 
                    isCurrentStep ? 'text-blue-600' : 'text-gray-400'
                  }`}>
                    {step.description}
                  </p>
                </div>
              </div>
              
              {/* Connector line */}
              {index < workflowSteps.length - 1 && (
                <div className={`absolute left-5 top-10 w-0.5 h-6 ${getConnectorColor(index)}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Company Operations Flow */}
      {currentStatus === 'active' && (
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-900 mb-4">Operations Workflow</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                <FileText className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-xs text-gray-600">Post Task</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                <Users className="w-4 h-4 text-purple-600" />
              </div>
              <span className="text-xs text-gray-600">Applicants</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mb-2">
                <UserCheck className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-xs text-gray-600">Assign</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mb-2">
                <DollarSign className="w-4 h-4 text-yellow-600" />
              </div>
              <span className="text-xs text-gray-600">Payment</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-mint-100 rounded-full flex items-center justify-center mb-2">
                <Star className="w-4 h-4 text-mint-600" />
              </div>
              <span className="text-xs text-gray-600">Rate & Close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyWorkflowStatus;
