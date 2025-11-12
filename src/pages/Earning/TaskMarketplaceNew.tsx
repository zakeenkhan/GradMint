import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import CodeFileUpload from '../../components/FileUpload/CodeFileUpload';
import { 
  Code, Palette, Database, Globe, Shield, Brain, Smartphone, Server,
  CheckCircle, Lock, Clock, DollarSign, Star, 
  Send, Award, Play, BookOpen, FileCode, Link,
  AlertCircle, Wallet, HelpCircle, X, Lightbulb, ChevronRight,
  Megaphone, PenTool, Video
} from 'lucide-react';

// Types
interface Task {
  id: number;
  skillName: string;
  title: string;
  question: string;
  description: string;
  payout: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedTime: string;
  isProject: boolean;
  hints?: string[];
  testCases?: string[];
  practicalTask: boolean;
  requiresVSCode: boolean;
  technologies?: string[];
  completed?: boolean;
  solutionFile?: File;
  aiDetectionScore?: number;
}

interface Skill {
  name: string;
  icon: React.ComponentType<any>;
  color: string;
  totalTasks: number;
}

// Skills configuration - All 12 skills
const skills: Skill[] = [
  { name: 'Web Development', icon: Code, color: '#00C896', totalTasks: 20 },
  { name: 'UI/UX Design', icon: Palette, color: '#EC4899', totalTasks: 20 },
  { name: 'Data Science', icon: Database, color: '#8B5CF6', totalTasks: 20 },
  { name: 'AI & Machine Learning', icon: Brain, color: '#F59E0B', totalTasks: 20 },
  { name: 'Cybersecurity', icon: Shield, color: '#EF4444', totalTasks: 20 },
  { name: 'Mobile Development', icon: Smartphone, color: '#3B82F6', totalTasks: 20 },
  { name: 'Backend Development', icon: Server, color: '#10B981', totalTasks: 20 },
  { name: 'Cloud & DevOps', icon: Globe, color: '#6366F1', totalTasks: 20 },
  { name: 'Quality Assurance', icon: CheckCircle, color: '#14B8A6', totalTasks: 20 },
  { name: 'Digital Marketing', icon: Megaphone, color: '#F97316', totalTasks: 20 },
  { name: 'Content Writing', icon: PenTool, color: '#A855F7', totalTasks: 20 },
  { name: 'Video Editing', icon: Video, color: '#EF4444', totalTasks: 20 },
];

// Skill-specific questions and templates
const getSkillQuestions = (skillName: string, difficulty: number): { question: string; concept: string; tech: string[] } => {
  const skillQuestions: Record<string, Array<{ question: string; concept: string; tech: string[] }>> = {
    'Web Development': [
      { question: 'Create a responsive landing page with navigation menu', concept: 'HTML structure, CSS flexbox/grid, responsive design', tech: ['HTML', 'CSS', 'JavaScript'] },
      { question: 'Build a todo list with add/delete functionality', concept: 'DOM manipulation, event handling, local storage', tech: ['HTML', 'CSS', 'JavaScript'] },
      { question: 'Implement a contact form with validation', concept: 'Form handling, input validation, error messages', tech: ['HTML', 'CSS', 'JavaScript'] },
      { question: 'Create a photo gallery with lightbox effect', concept: 'CSS transitions, JavaScript events, modal implementation', tech: ['HTML', 'CSS', 'JavaScript'] },
      { question: 'Build a weather app using API', concept: 'API integration, async/await, error handling', tech: ['JavaScript', 'REST API', 'JSON'] },
      { question: 'Develop a React component library', concept: 'Component architecture, props, state management', tech: ['React', 'JavaScript', 'CSS'] },
      { question: 'Create a shopping cart with Redux', concept: 'State management, reducers, actions', tech: ['React', 'Redux', 'JavaScript'] },
      { question: 'Build a real-time chat application', concept: 'Real-time messaging, WebSocket, chat functionality', tech: ['React', 'Socket.io', 'Node.js'] },
      { question: 'Implement authentication system', concept: 'JWT tokens, protected routes, user sessions', tech: ['React', 'Node.js', 'JWT'] },
      { question: 'Create a full-stack e-commerce platform', concept: 'Database design, API development, payment integration', tech: ['React', 'Node.js', 'MongoDB', 'Stripe'] },
      { question: 'Build advanced React patterns', concept: 'Higher-order components, render props, custom hooks', tech: ['React', 'TypeScript', 'Advanced Patterns'] },
      { question: 'Develop performance optimization', concept: 'Code splitting, lazy loading, performance monitoring', tech: ['React', 'Webpack', 'Performance'] },
      { question: 'Create progressive web app', concept: 'Service workers, offline functionality, PWA features', tech: ['PWA', 'Service Workers', 'Manifest'] },
      { question: 'Build GraphQL integration', concept: 'GraphQL queries, mutations, Apollo client', tech: ['GraphQL', 'Apollo', 'React'] },
      { question: 'Implement micro-frontends', concept: 'Module federation, micro-frontend architecture', tech: ['Micro-frontends', 'Module Federation', 'Webpack'] }
    ],
    'UI/UX Design': [
      { question: 'Create a user persona and journey map', concept: 'User research, persona development, journey mapping', tech: ['Figma', 'User Research', 'Journey Mapping'] },
      { question: 'Design a mobile-first wireframe', concept: 'Mobile-first design, wireframing, responsive layouts', tech: ['Figma', 'Wireframing', 'Mobile Design'] },
      { question: 'Build a design system component', concept: 'Design systems, component libraries, consistency', tech: ['Figma', 'Design Systems', 'Components'] },
      { question: 'Create an accessibility audit', concept: 'Accessibility guidelines, WCAG compliance, inclusive design', tech: ['Accessibility', 'WCAG', 'Inclusive Design'] },
      { question: 'Design a data visualization dashboard', concept: 'Information architecture, data visualization, dashboard design', tech: ['Figma', 'Data Visualization', 'Dashboard'] },
      { question: 'Conduct usability testing', concept: 'Usability testing, user feedback, iterative design', tech: ['Usability Testing', 'User Research', 'Prototyping'] },
      { question: 'Create interactive prototypes', concept: 'Prototyping, interaction design, user flows', tech: ['Figma', 'Prototyping', 'Interaction Design'] },
      { question: 'Design for multiple platforms', concept: 'Cross-platform design, design consistency, platform guidelines', tech: ['Multi-platform', 'Design Guidelines', 'Consistency'] },
      { question: 'Build a design handoff system', concept: 'Design handoff, developer collaboration, design specs', tech: ['Figma', 'Design Handoff', 'Collaboration'] },
      { question: 'Create a brand identity system', concept: 'Brand design, visual identity, brand guidelines', tech: ['Brand Design', 'Visual Identity', 'Guidelines'] },
      { question: 'Design complex user interfaces', concept: 'Complex UI patterns, information hierarchy, visual design', tech: ['Advanced UI', 'Visual Design', 'Hierarchy'] },
      { question: 'Conduct design research', concept: 'Design research methods, user insights, research synthesis', tech: ['Design Research', 'User Insights', 'Research Methods'] },
      { question: 'Create motion design concepts', concept: 'Motion design, micro-interactions, animation principles', tech: ['Motion Design', 'Animation', 'Micro-interactions'] },
      { question: 'Design service blueprints', concept: 'Service design, customer experience, touchpoint mapping', tech: ['Service Design', 'CX Design', 'Blueprinting'] },
      { question: 'Build design strategy framework', concept: 'Design strategy, business alignment, design thinking', tech: ['Design Strategy', 'Business Design', 'Framework'] }
    ],
    'Quality Assurance': [
      { question: 'Write unit tests for a calculator function', concept: 'Unit testing, test cases, assertion methods', tech: ['Jest', 'Testing Framework', 'JavaScript'] },
      { question: 'Create automated UI tests', concept: 'UI automation, element selection, test scenarios', tech: ['Selenium', 'Cypress', 'Test Automation'] },
      { question: 'Design test cases for login functionality', concept: 'Test case design, boundary testing, negative testing', tech: ['Test Design', 'Test Cases', 'QA Methodology'] },
      { question: 'Implement API testing suite', concept: 'API testing, request validation, response verification', tech: ['Postman', 'API Testing', 'REST'] },
      { question: 'Create performance test scripts', concept: 'Performance testing, load testing, stress testing', tech: ['JMeter', 'Performance Testing', 'Load Testing'] },
      { question: 'Build test data management', concept: 'Test data creation, data-driven testing, test fixtures', tech: ['Test Data', 'Data Management', 'Fixtures'] },
      { question: 'Design regression test suite', concept: 'Regression testing, test suite organization, test maintenance', tech: ['Regression Testing', 'Test Suite', 'Maintenance'] },
      { question: 'Implement cross-browser testing', concept: 'Cross-browser compatibility, browser testing, compatibility matrix', tech: ['Cross-browser', 'Browser Testing', 'Compatibility'] },
      { question: 'Create mobile app testing strategy', concept: 'Mobile testing, device testing, app testing methodologies', tech: ['Mobile Testing', 'Device Testing', 'App Testing'] },
      { question: 'Build security testing framework', concept: 'Security testing, vulnerability assessment, penetration testing', tech: ['Security Testing', 'Vulnerability', 'Penetration Testing'] },
      { question: 'Design accessibility testing process', concept: 'Accessibility testing, WCAG compliance, assistive technology', tech: ['Accessibility Testing', 'WCAG', 'Assistive Tech'] },
      { question: 'Implement CI/CD testing pipeline', concept: 'Continuous testing, pipeline integration, automated deployment', tech: ['CI/CD', 'Pipeline Testing', 'Automation'] },
      { question: 'Create test reporting dashboard', concept: 'Test reporting, metrics analysis, quality dashboards', tech: ['Test Reporting', 'Metrics', 'Dashboards'] },
      { question: 'Build exploratory testing framework', concept: 'Exploratory testing, ad-hoc testing, bug discovery', tech: ['Exploratory Testing', 'Bug Discovery', 'Manual Testing'] },
      { question: 'Design quality assurance process', concept: 'QA processes, quality metrics, process improvement', tech: ['QA Process', 'Quality Metrics', 'Process Design'] }
    ],
    'Data Science': [
      { question: 'Analyze customer data with pandas', concept: 'Data manipulation, pandas operations, data cleaning', tech: ['Python', 'Pandas', 'Data Analysis'] },
      { question: 'Create data visualizations', concept: 'Data visualization, statistical charts, visual storytelling', tech: ['Python', 'Matplotlib', 'Seaborn'] },
      { question: 'Build predictive model', concept: 'Machine learning, model training, prediction algorithms', tech: ['Python', 'Scikit-learn', 'ML'] },
      { question: 'Perform statistical analysis', concept: 'Statistical methods, hypothesis testing, data interpretation', tech: ['Python', 'Statistics', 'SciPy'] },
      { question: 'Clean and preprocess data', concept: 'Data cleaning, preprocessing, feature engineering', tech: ['Python', 'Pandas', 'Data Preprocessing'] },
      { question: 'Create data pipeline', concept: 'ETL processes, data pipeline, workflow automation', tech: ['Python', 'ETL', 'Data Pipeline'] },
      { question: 'Build classification model', concept: 'Classification algorithms, model evaluation, performance metrics', tech: ['Python', 'Classification', 'Model Evaluation'] },
      { question: 'Analyze time series data', concept: 'Time series analysis, forecasting, temporal patterns', tech: ['Python', 'Time Series', 'Forecasting'] },
      { question: 'Create interactive dashboard', concept: 'Dashboard development, interactive visualizations, business intelligence', tech: ['Python', 'Streamlit', 'Dashboard'] },
      { question: 'Perform clustering analysis', concept: 'Clustering algorithms, unsupervised learning, pattern recognition', tech: ['Python', 'Clustering', 'Unsupervised Learning'] },
      { question: 'Build recommendation system', concept: 'Recommendation algorithms, collaborative filtering, content-based filtering', tech: ['Python', 'Recommendation Systems', 'ML'] },
      { question: 'Analyze A/B test results', concept: 'A/B testing, statistical significance, experimental design', tech: ['Python', 'A/B Testing', 'Statistics'] },
      { question: 'Create feature engineering pipeline', concept: 'Feature engineering, feature selection, dimensionality reduction', tech: ['Python', 'Feature Engineering', 'ML Pipeline'] },
      { question: 'Build deep learning model', concept: 'Neural networks, deep learning, model architecture', tech: ['Python', 'TensorFlow', 'Deep Learning'] },
      { question: 'Perform big data analysis', concept: 'Big data processing, distributed computing, scalable analytics', tech: ['Python', 'Spark', 'Big Data'] }
    ],
    'AI & Machine Learning': [
      { question: 'Build neural network from scratch', concept: 'Neural networks, backpropagation, gradient descent', tech: ['Python', 'NumPy', 'Neural Networks'] },
      { question: 'Create computer vision model', concept: 'Computer vision, image processing, CNN architecture', tech: ['Python', 'OpenCV', 'TensorFlow'] },
      { question: 'Develop NLP text classifier', concept: 'Natural language processing, text classification, tokenization', tech: ['Python', 'NLTK', 'NLP'] },
      { question: 'Build recommendation engine', concept: 'Recommendation systems, collaborative filtering, matrix factorization', tech: ['Python', 'Recommendation', 'ML'] },
      { question: 'Create chatbot with NLP', concept: 'Conversational AI, intent recognition, dialogue systems', tech: ['Python', 'NLP', 'Chatbot'] },
      { question: 'Implement reinforcement learning', concept: 'Reinforcement learning, Q-learning, policy optimization', tech: ['Python', 'RL', 'OpenAI Gym'] },
      { question: 'Build generative AI model', concept: 'Generative models, GANs, VAEs, creative AI', tech: ['Python', 'Generative AI', 'GANs'] },
      { question: 'Create object detection system', concept: 'Object detection, YOLO, R-CNN, computer vision', tech: ['Python', 'Object Detection', 'YOLO'] },
      { question: 'Develop speech recognition', concept: 'Speech processing, audio analysis, speech-to-text', tech: ['Python', 'Speech Recognition', 'Audio'] },
      { question: 'Build time series forecasting', concept: 'Time series forecasting, LSTM, temporal modeling', tech: ['Python', 'Time Series', 'LSTM'] },
      { question: 'Create anomaly detection system', concept: 'Anomaly detection, outlier detection, unsupervised learning', tech: ['Python', 'Anomaly Detection', 'ML'] },
      { question: 'Implement transfer learning', concept: 'Transfer learning, pre-trained models, fine-tuning', tech: ['Python', 'Transfer Learning', 'Pre-trained Models'] },
      { question: 'Build multi-modal AI system', concept: 'Multi-modal learning, vision-language models, cross-modal AI', tech: ['Python', 'Multi-modal AI', 'Vision-Language'] },
      { question: 'Create AI model deployment', concept: 'Model deployment, MLOps, production AI systems', tech: ['Python', 'MLOps', 'Model Deployment'] },
      { question: 'Develop explainable AI', concept: 'Explainable AI, model interpretability, SHAP, LIME', tech: ['Python', 'Explainable AI', 'Model Interpretability'] }
    ],
    'Cybersecurity': [
      { question: 'Perform vulnerability assessment', concept: 'Vulnerability scanning, security assessment, risk analysis', tech: ['Nmap', 'Vulnerability Scanners', 'Security Assessment'] },
      { question: 'Create secure authentication system', concept: 'Authentication security, password hashing, multi-factor authentication', tech: ['Security', 'Authentication', 'Cryptography'] },
      { question: 'Build network intrusion detection', concept: 'Network security, intrusion detection, traffic analysis', tech: ['Network Security', 'IDS', 'Traffic Analysis'] },
      { question: 'Implement encryption system', concept: 'Cryptography, encryption algorithms, key management', tech: ['Cryptography', 'Encryption', 'Key Management'] },
      { question: 'Create security monitoring dashboard', concept: 'Security monitoring, SIEM, threat detection', tech: ['SIEM', 'Security Monitoring', 'Threat Detection'] },
      { question: 'Perform penetration testing', concept: 'Penetration testing, ethical hacking, security exploitation', tech: ['Penetration Testing', 'Ethical Hacking', 'Security Tools'] },
      { question: 'Build malware detection system', concept: 'Malware analysis, signature detection, behavioral analysis', tech: ['Malware Analysis', 'Antivirus', 'Security'] },
      { question: 'Create incident response plan', concept: 'Incident response, security procedures, crisis management', tech: ['Incident Response', 'Security Procedures', 'Crisis Management'] },
      { question: 'Implement access control system', concept: 'Access control, authorization, identity management', tech: ['Access Control', 'IAM', 'Authorization'] },
      { question: 'Build security audit framework', concept: 'Security auditing, compliance checking, risk assessment', tech: ['Security Audit', 'Compliance', 'Risk Assessment'] },
      { question: 'Create threat intelligence system', concept: 'Threat intelligence, IOC analysis, threat hunting', tech: ['Threat Intelligence', 'IOC Analysis', 'Threat Hunting'] },
      { question: 'Implement secure coding practices', concept: 'Secure coding, code security, vulnerability prevention', tech: ['Secure Coding', 'Code Security', 'OWASP'] },
      { question: 'Build forensic analysis tools', concept: 'Digital forensics, evidence analysis, investigation techniques', tech: ['Digital Forensics', 'Evidence Analysis', 'Investigation'] },
      { question: 'Create security awareness program', concept: 'Security awareness, training programs, human factors', tech: ['Security Awareness', 'Training', 'Human Factors'] },
      { question: 'Develop zero-trust architecture', concept: 'Zero-trust security, network segmentation, continuous verification', tech: ['Zero Trust', 'Network Security', 'Architecture'] }
    ],
    'Mobile Development': [
      { question: 'Create basic mobile app UI', concept: 'Mobile UI design, layouts, navigation patterns', tech: ['React Native', 'Mobile UI', 'Navigation'] },
      { question: 'Implement local data storage', concept: 'Local storage, data persistence, offline functionality', tech: ['React Native', 'AsyncStorage', 'Local Storage'] },
      { question: 'Build API integration', concept: 'API integration, HTTP requests, data fetching', tech: ['React Native', 'API Integration', 'HTTP'] },
      { question: 'Create push notification system', concept: 'Push notifications, background tasks, user engagement', tech: ['React Native', 'Push Notifications', 'Background Tasks'] },
      { question: 'Implement device features', concept: 'Device APIs, camera, GPS, sensors integration', tech: ['React Native', 'Device APIs', 'Native Features'] },
      { question: 'Build authentication flow', concept: 'Mobile authentication, secure login, user sessions', tech: ['React Native', 'Authentication', 'Security'] },
      { question: 'Create real-time chat app', concept: 'Real-time messaging, WebSocket, chat functionality', tech: ['React Native', 'WebSocket', 'Real-time'] },
      { question: 'Implement offline functionality', concept: 'Offline support, data synchronization, caching strategies', tech: ['React Native', 'Offline', 'Data Sync'] },
      { question: 'Build e-commerce mobile app', concept: 'E-commerce features, payment integration, shopping cart', tech: ['React Native', 'E-commerce', 'Payments'] },
      { question: 'Create social media features', concept: 'Social features, media sharing, user interactions', tech: ['React Native', 'Social Features', 'Media'] },
      { question: 'Implement performance optimization', concept: 'Mobile performance, optimization techniques, memory management', tech: ['React Native', 'Performance', 'Optimization'] },
      { question: 'Build cross-platform compatibility', concept: 'Cross-platform development, platform-specific code, native modules', tech: ['React Native', 'Cross-platform', 'Native Modules'] },
      { question: 'Create app store deployment', concept: 'App deployment, app store guidelines, release management', tech: ['App Store', 'Deployment', 'Release Management'] },
      { question: 'Implement advanced animations', concept: 'Mobile animations, gesture handling, interactive UI', tech: ['React Native', 'Animations', 'Gestures'] },
      { question: 'Build enterprise mobile solution', concept: 'Enterprise features, security, scalability, MDM integration', tech: ['Enterprise Mobile', 'Security', 'MDM'] }
    ],
    'Backend Development': [
      { question: 'Create REST API endpoints', concept: 'RESTful API design, HTTP methods, endpoint structure', tech: ['Node.js', 'Express', 'REST API'] },
      { question: 'Implement database operations', concept: 'Database integration, CRUD operations, data modeling', tech: ['Node.js', 'MongoDB', 'Database'] },
      { question: 'Build authentication middleware', concept: 'Authentication, middleware, JWT tokens, security', tech: ['Node.js', 'JWT', 'Authentication'] },
      { question: 'Create data validation system', concept: 'Input validation, data sanitization, error handling', tech: ['Node.js', 'Validation', 'Error Handling'] },
      { question: 'Implement file upload service', concept: 'File handling, storage solutions, upload processing', tech: ['Node.js', 'File Upload', 'Storage'] },
      { question: 'Build real-time WebSocket server', concept: 'WebSocket implementation, real-time communication, event handling', tech: ['Node.js', 'WebSocket', 'Real-time'] },
      { question: 'Create caching layer', concept: 'Caching strategies, Redis integration, performance optimization', tech: ['Node.js', 'Redis', 'Caching'] },
      { question: 'Implement API rate limiting', concept: 'Rate limiting, throttling, API security, performance', tech: ['Node.js', 'Rate Limiting', 'API Security'] },
      { question: 'Build microservices architecture', concept: 'Microservices design, service communication, distributed systems', tech: ['Node.js', 'Microservices', 'Distributed Systems'] },
      { question: 'Create background job processing', concept: 'Background jobs, task queues, asynchronous processing', tech: ['Node.js', 'Job Queues', 'Background Processing'] },
      { question: 'Implement search functionality', concept: 'Search implementation, indexing, query optimization', tech: ['Node.js', 'Search', 'Elasticsearch'] },
      { question: 'Build payment processing system', concept: 'Payment integration, transaction handling, security compliance', tech: ['Node.js', 'Payment Processing', 'Stripe'] },
      { question: 'Create logging and monitoring', concept: 'Application logging, monitoring, error tracking, observability', tech: ['Node.js', 'Logging', 'Monitoring'] },
      { question: 'Implement GraphQL server', concept: 'GraphQL implementation, schema design, resolvers', tech: ['Node.js', 'GraphQL', 'Schema Design'] },
      { question: 'Build scalable architecture', concept: 'Scalability patterns, load balancing, performance optimization', tech: ['Node.js', 'Scalability', 'Load Balancing'] }
    ],
    'Cloud & DevOps': [
      { question: 'Deploy application to cloud', concept: 'Cloud deployment, infrastructure setup, application hosting', tech: ['AWS', 'Cloud Deployment', 'Infrastructure'] },
      { question: 'Create CI/CD pipeline', concept: 'Continuous integration, automated deployment, pipeline configuration', tech: ['CI/CD', 'GitHub Actions', 'Automation'] },
      { question: 'Implement infrastructure as code', concept: 'IaC principles, infrastructure automation, version control', tech: ['Terraform', 'IaC', 'Infrastructure Automation'] },
      { question: 'Set up container orchestration', concept: 'Container management, orchestration, scaling strategies', tech: ['Docker', 'Kubernetes', 'Container Orchestration'] },
      { question: 'Build monitoring system', concept: 'System monitoring, metrics collection, alerting', tech: ['Prometheus', 'Grafana', 'Monitoring'] },
      { question: 'Create backup and recovery', concept: 'Backup strategies, disaster recovery, data protection', tech: ['Backup', 'Disaster Recovery', 'Data Protection'] },
      { question: 'Implement auto-scaling', concept: 'Auto-scaling configuration, load balancing, resource optimization', tech: ['Auto Scaling', 'Load Balancing', 'Resource Management'] },
      { question: 'Set up security policies', concept: 'Cloud security, IAM policies, access control', tech: ['Cloud Security', 'IAM', 'Access Control'] },
      { question: 'Build serverless architecture', concept: 'Serverless computing, function-as-a-service, event-driven architecture', tech: ['Serverless', 'AWS Lambda', 'Event-driven'] },
      { question: 'Create network architecture', concept: 'Network design, VPC configuration, security groups', tech: ['Network Architecture', 'VPC', 'Network Security'] },
      { question: 'Implement logging aggregation', concept: 'Log management, centralized logging, log analysis', tech: ['Log Management', 'ELK Stack', 'Log Analysis'] },
      { question: 'Build multi-environment setup', concept: 'Environment management, deployment strategies, configuration management', tech: ['Environment Management', 'Configuration', 'Deployment'] },
      { question: 'Create cost optimization strategy', concept: 'Cost management, resource optimization, billing optimization', tech: ['Cost Optimization', 'Resource Management', 'FinOps'] },
      { question: 'Implement blue-green deployment', concept: 'Deployment strategies, zero-downtime deployment, rollback procedures', tech: ['Blue-Green Deployment', 'Zero-downtime', 'Rollback'] },
      { question: 'Build complete DevOps pipeline', concept: 'End-to-end DevOps, automation, best practices, toolchain integration', tech: ['DevOps Pipeline', 'Automation', 'Toolchain'] }
    ],
    'Digital Marketing': [
      { question: 'Create social media marketing campaign', concept: 'Social media strategy, content planning, audience engagement', tech: ['Social Media', 'Content Marketing', 'Analytics'] },
      { question: 'Build SEO optimization strategy', concept: 'Search engine optimization, keyword research, on-page SEO', tech: ['SEO', 'Keyword Research', 'Analytics'] },
      { question: 'Design email marketing campaign', concept: 'Email marketing, campaign design, conversion optimization', tech: ['Email Marketing', 'Campaign Design', 'Analytics'] },
      { question: 'Create content marketing plan', concept: 'Content strategy, content calendar, audience targeting', tech: ['Content Marketing', 'Strategy', 'Planning'] },
      { question: 'Implement Google Ads campaign', concept: 'PPC advertising, Google Ads, campaign optimization', tech: ['Google Ads', 'PPC', 'Campaign Management'] },
      { question: 'Build influencer marketing strategy', concept: 'Influencer partnerships, campaign management, ROI tracking', tech: ['Influencer Marketing', 'Partnerships', 'Analytics'] },
      { question: 'Create brand awareness campaign', concept: 'Brand building, awareness strategies, multi-channel marketing', tech: ['Brand Marketing', 'Multi-channel', 'Strategy'] },
      { question: 'Design conversion funnel', concept: 'Conversion optimization, funnel design, user journey mapping', tech: ['Conversion Optimization', 'Funnel Design', 'Analytics'] },
      { question: 'Implement marketing automation', concept: 'Marketing automation, workflow design, lead nurturing', tech: ['Marketing Automation', 'Workflows', 'CRM'] },
      { question: 'Create video marketing campaign', concept: 'Video marketing, content creation, platform optimization', tech: ['Video Marketing', 'Content Creation', 'Social Media'] },
      { question: 'Build affiliate marketing program', concept: 'Affiliate marketing, partner management, commission structure', tech: ['Affiliate Marketing', 'Partner Management', 'Tracking'] },
      { question: 'Design retargeting campaign', concept: 'Retargeting strategies, pixel implementation, audience segmentation', tech: ['Retargeting', 'Pixel Tracking', 'Segmentation'] },
      { question: 'Create analytics dashboard', concept: 'Marketing analytics, KPI tracking, data visualization', tech: ['Analytics', 'KPI Tracking', 'Dashboards'] },
      { question: 'Implement A/B testing strategy', concept: 'A/B testing, experimentation, conversion optimization', tech: ['A/B Testing', 'Experimentation', 'Optimization'] },
      { question: 'Build comprehensive digital strategy', concept: 'Digital strategy, multi-channel integration, ROI optimization', tech: ['Digital Strategy', 'Multi-channel', 'ROI'] }
    ],
    'Content Writing': [
      { question: 'Write SEO-optimized blog post', concept: 'SEO writing, keyword integration, engaging content', tech: ['SEO Writing', 'Blogging', 'Content Strategy'] },
      { question: 'Create product descriptions', concept: 'Product copywriting, persuasive writing, conversion focus', tech: ['Copywriting', 'Product Description', 'E-commerce'] },
      { question: 'Write website copy', concept: 'Web copywriting, UX writing, brand voice', tech: ['Web Copy', 'UX Writing', 'Brand Voice'] },
      { question: 'Create email newsletter content', concept: 'Email writing, engagement strategies, call-to-action', tech: ['Email Writing', 'Newsletter', 'Engagement'] },
      { question: 'Write social media content', concept: 'Social media writing, platform optimization, engagement', tech: ['Social Media Writing', 'Platform Strategy', 'Engagement'] },
      { question: 'Create technical documentation', concept: 'Technical writing, documentation, clarity and structure', tech: ['Technical Writing', 'Documentation', 'Structure'] },
      { question: 'Write case studies', concept: 'Case study writing, storytelling, results presentation', tech: ['Case Studies', 'Storytelling', 'Business Writing'] },
      { question: 'Create landing page copy', concept: 'Landing page writing, conversion optimization, persuasion', tech: ['Landing Page Copy', 'Conversion', 'Persuasion'] },
      { question: 'Write press releases', concept: 'Press release writing, news angle, media relations', tech: ['Press Release', 'Media Relations', 'News Writing'] },
      { question: 'Create video scripts', concept: 'Script writing, video content, storytelling', tech: ['Script Writing', 'Video Content', 'Storytelling'] },
      { question: 'Write white papers', concept: 'White paper writing, research presentation, thought leadership', tech: ['White Papers', 'Research Writing', 'Thought Leadership'] },
      { question: 'Create ad copy', concept: 'Ad copywriting, persuasive writing, call-to-action', tech: ['Ad Copy', 'Persuasive Writing', 'CTA'] },
      { question: 'Write brand storytelling', concept: 'Brand narrative, storytelling, emotional connection', tech: ['Brand Storytelling', 'Narrative', 'Branding'] },
      { question: 'Create content strategy', concept: 'Content planning, editorial calendar, audience targeting', tech: ['Content Strategy', 'Planning', 'Audience'] },
      { question: 'Write comprehensive content guide', concept: 'Content guidelines, style guide, brand consistency', tech: ['Style Guide', 'Brand Guidelines', 'Content Standards'] }
    ],
    'Video Editing': [
      { question: 'Edit promotional video', concept: 'Video editing, promotional content, storytelling', tech: ['Premiere Pro', 'Video Editing', 'Storytelling'] },
      { question: 'Create social media video', concept: 'Short-form video, platform optimization, engagement', tech: ['Video Editing', 'Social Media', 'Short-form'] },
      { question: 'Edit YouTube content', concept: 'YouTube editing, pacing, audience retention', tech: ['Premiere Pro', 'YouTube', 'Content Editing'] },
      { question: 'Create motion graphics', concept: 'Motion design, animation, visual effects', tech: ['After Effects', 'Motion Graphics', 'Animation'] },
      { question: 'Edit corporate video', concept: 'Corporate video, professional editing, brand alignment', tech: ['Video Editing', 'Corporate', 'Professional'] },
      { question: 'Create video transitions', concept: 'Transitions, effects, smooth editing', tech: ['Premiere Pro', 'Transitions', 'Effects'] },
      { question: 'Edit interview footage', concept: 'Interview editing, multi-camera, audio sync', tech: ['Video Editing', 'Multi-camera', 'Audio'] },
      { question: 'Create title sequences', concept: 'Title design, typography, animation', tech: ['After Effects', 'Title Design', 'Typography'] },
      { question: 'Edit music video', concept: 'Music video editing, rhythm, visual storytelling', tech: ['Video Editing', 'Music Video', 'Rhythm'] },
      { question: 'Create video effects', concept: 'Visual effects, compositing, color grading', tech: ['After Effects', 'VFX', 'Color Grading'] },
      { question: 'Edit documentary footage', concept: 'Documentary editing, narrative structure, pacing', tech: ['Video Editing', 'Documentary', 'Narrative'] },
      { question: 'Create animated explainer', concept: 'Explainer videos, animation, clear communication', tech: ['After Effects', 'Animation', 'Explainer'] },
      { question: 'Edit commercial video', concept: 'Commercial editing, brand message, impact', tech: ['Video Editing', 'Commercial', 'Branding'] },
      { question: 'Create video color grading', concept: 'Color grading, color correction, visual mood', tech: ['DaVinci Resolve', 'Color Grading', 'Color Theory'] },
      { question: 'Edit complete video project', concept: 'Full video production, post-production workflow, delivery', tech: ['Video Editing', 'Post-production', 'Workflow'] }
    ]
  };
  
  const questions = skillQuestions[skillName] || skillQuestions['Web Development'];
  const questionIndex = Math.min(difficulty - 1, questions.length - 1);
  return questions[questionIndex];
};

// Get project questions for final projects  
const getProjectQuestions = (skillName: string, projectNum: number): { question: string; concept: string; tech: string[] } => {
  const projectQuestions: Record<string, Array<{ question: string; concept: string; tech: string[] }>> = {
    'Web Development': [
      { question: 'Build a full-stack e-commerce platform with payment integration', concept: 'Full-stack development, payment processing, user management', tech: ['React', 'Node.js', 'MongoDB', 'Stripe'] },
      { question: 'Create a social media platform with real-time features', concept: 'Real-time communication, social features, scalable architecture', tech: ['React', 'Socket.io', 'Node.js', 'Redis'] },
      { question: 'Develop a project management tool with team collaboration', concept: 'Team collaboration, project management, real-time updates', tech: ['React', 'Node.js', 'WebSocket', 'Database'] },
      { question: 'Build a learning management system (LMS)', concept: 'Educational platform, content management, user progress tracking', tech: ['React', 'Node.js', 'Video Streaming', 'Database'] },
      { question: 'Create a comprehensive business dashboard with analytics', concept: 'Data visualization, business intelligence, real-time analytics', tech: ['React', 'D3.js', 'Node.js', 'Analytics'] }
    ]
  };
  
  const projects = projectQuestions[skillName] || projectQuestions['Web Development'];
  const projectIndex = Math.min(projectNum - 1, projects.length - 1);
  return projects[projectIndex];
};

// Generate tasks for each skill (15 regular + 5 projects)
const generateTasksForSkill = (skillName: string): Task[] => {
  const tasks: Task[] = [];
  
  // 15 Regular Tasks
  for (let i = 1; i <= 15; i++) {
    const difficultyLevel = Math.min(i, 10); // Difficulty 1-10
    const taskData = getSkillQuestions(skillName, difficultyLevel);
    
    tasks.push({
      id: i,
      skillName,
      title: `${skillName} Task ${i} (Level ${difficultyLevel})`,
      question: taskData.question,
      description: `This is a practical coding task. You'll need to implement the solution and demonstrate understanding of: ${taskData.concept}. Deployment is optional.`,
      payout: 5000 + (i * 300),
      difficulty: difficultyLevel <= 3 ? 'Easy' : difficultyLevel <= 7 ? 'Medium' : 'Hard',
      estimatedTime: difficultyLevel <= 3 ? '2-4 hours' : difficultyLevel <= 7 ? '4-8 hours' : '8-12 hours',
      isProject: false,
      practicalTask: true,
      requiresVSCode: true,
      technologies: taskData.tech,
      hints: [
        `Focus on demonstrating: ${taskData.concept}`,
        'Break down the requirements into smaller features',
        'Test each feature thoroughly before moving to the next',
        'Deployment is optional - focus on code quality and functionality'
      ]
    });
  }
  
  // 5 Final Projects
  for (let i = 16; i <= 20; i++) {
    const projectNum = i - 15;
    const projectData = getProjectQuestions(skillName, projectNum);
    
    tasks.push({
      id: i,
      skillName,
      title: `${skillName} - Final Project ${projectNum}`,
      question: projectData.question,
      description: `Create a fully functional project demonstrating advanced concepts: ${projectData.concept}. Include documentation, testing, and deployment to a live platform. Deployment is mandatory for this project.`,
      payout: 15000 + (projectNum * 5000),
      difficulty: 'Hard',
      estimatedTime: '1-2 weeks',
      isProject: true,
      practicalTask: true,
      requiresVSCode: true,
      technologies: projectData.tech,
      hints: [
        `Focus on demonstrating: ${projectData.concept}`,
        'Plan your project architecture first',
        'Implement features incrementally',
        'Write clean, documented code',
        'Deploy to a live platform (Vercel, Netlify, or GitHub Pages)',
        'Test thoroughly before submission'
      ]
    });
  }
  
  return tasks;
};

const TaskMarketplaceNew: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedSkill, setSelectedSkill] = useState<string>('');
  const [currentTaskId, setCurrentTaskId] = useState<number>(1);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [projectUrl, setProjectUrl] = useState<string>('');
  const [explanation, setExplanation] = useState<string>('');
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [walletBalance, setWalletBalance] = useState<number>(0);
  const [showTaskSolver, setShowTaskSolver] = useState<boolean>(false);
  const [, setVsCodeDetected] = useState<boolean>(false);
  const [pendingPayments, setPendingPayments] = useState<{taskId: number, amount: number}[]>([]);
  const [showPaymentTransfer, setShowPaymentTransfer] = useState<boolean>(false);
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);
  const [currentTaskForHelp, setCurrentTaskForHelp] = useState<Task | null>(null);

  // Load persisted data from localStorage on mount
  useEffect(() => {
    const savedCompletedTasks = localStorage.getItem('completedTasks');
    const savedWalletBalance = localStorage.getItem('walletBalance');
    const savedSelectedSkill = localStorage.getItem('selectedSkill');
    const savedCurrentTaskId = localStorage.getItem('currentTaskId');
    
    if (savedCompletedTasks) {
      setCompletedTasks(new Set(JSON.parse(savedCompletedTasks)));
    }
    if (savedWalletBalance) {
      setWalletBalance(Number(savedWalletBalance));
    }
    
    // Restore selected skill if user has passed it (so they can continue where they left off)
    if (savedSelectedSkill && user?.passedSkills?.includes(savedSelectedSkill)) {
      setSelectedSkill(savedSelectedSkill);
      
      // Restore current task position
      if (savedCurrentTaskId) {
        const taskId = Number(savedCurrentTaskId);
        if (!isNaN(taskId)) {
          setCurrentTaskId(taskId);
        }
      }
    } else {
      // If no valid saved skill, start with grid view
      setSelectedSkill('');
    }
  }, [user]);

  // If a skill is provided via query param, open that skill directly if unlocked, otherwise redirect to its evaluation
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const skillParam = params.get('skill');
      if (!skillParam) return;

      // Find skill by slug
      const match = skills.find(s => s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === skillParam);
      if (!match) return;

      // If user has passed this skill, open its tasks view
      if (user?.passedSkills?.includes(match.name)) {
        setSelectedSkill(match.name);
      } else {
        // Otherwise, send to evaluation for that skill
        navigate(`/earning/evaluation?skill=${encodeURIComponent(skillParam)}`);
      }
    } catch (_) {
      // ignore
    }
  }, [user?.passedSkills, navigate]);

  // Save completed tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('completedTasks', JSON.stringify(Array.from(completedTasks)));
  }, [completedTasks]);

  // Save wallet balance to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('walletBalance', walletBalance.toString());
  }, [walletBalance]);

  // Save selected skill to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('selectedSkill', selectedSkill);
  }, [selectedSkill]);

  // Save current task ID to localStorage whenever it changes
  useEffect(() => {
    if (currentTaskId) {
      localStorage.setItem('currentTaskId', currentTaskId.toString());
    }
  }, [currentTaskId]);

  // Simulate VS Code detection
  useEffect(() => {
    const detectVSCode = () => {
      // In real implementation, check for VS Code process or extension
      const hasVSCode = Math.random() > 0.3; // Simulated
      setVsCodeDetected(hasVSCode);
    };
    detectVSCode();
  }, []);

  // Get user's passed skills
  const passedSkills = user?.passedSkills || [];

  // Check if user has passed evaluation for selected skill
  const hasPassedSelectedSkill = selectedSkill ? passedSkills.includes(selectedSkill) : false;

  // Generate skill-based evaluation URL
  const getEvaluationUrl = (skillName: string) => {
    const skillSlug = skillName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return `/earning/evaluation?skill=${encodeURIComponent(skillSlug)}`;
  };

  // Handle file upload
  const handleFileUpload = (file: File, content: string, aiScore: number) => {
    setUserAnswer(content); // Use file content as answer
  };

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 2500);
  };

  // Handle payment transfer
  const handleTransferToWallet = (taskId: number, amount: number) => {
    setWalletBalance(prev => prev + amount);
    setPendingPayments(prev => prev.filter(p => p.taskId !== taskId));
    showToast('Your money transferred successfully.');
  };

  const handleTransferAll = () => {
    pendingPayments.forEach(payment => {
      setWalletBalance(prev => prev + payment.amount);
    });
    setPendingPayments([]);
    setShowPaymentTransfer(false);
    showToast('All payments transferred successfully.');
  };

  // Complete task and show transfer option
  const completeTask = (taskId: number, amount: number) => {
    setCompletedTasks(prev => new Set([...prev, `${selectedSkill}-${taskId}`]));
    setPendingPayments(prev => [...prev, { taskId, amount }]);
    setShowPaymentTransfer(true); // Show transfer modal
  };

  // Get next available task ID
  const getNextTaskId = useCallback(() => {
    for (let i = 1; i <= 20; i++) {
      const completed = completedTasks.has(`${selectedSkill}-${i}`);
      const prevCompleted = i === 1 || completedTasks.has(`${selectedSkill}-${i - 1}`);
      if (!completed && prevCompleted) {
        return i;
      }
    }
    return 1; // Fallback to first task
  }, [selectedSkill, completedTasks]);

  // Get all tasks for selected skill
  const skillTasks = generateTasksForSkill(selectedSkill);
  
  // Always start from first incomplete task
  useEffect(() => {
    setCurrentTaskId(getNextTaskId());
  }, [selectedSkill, completedTasks, getNextTaskId]);
  
  const currentTask = skillTasks.find(t => t.id === currentTaskId);
  
  // Calculate progress
  const completedCount = Array.from(completedTasks).filter(t => t.startsWith(selectedSkill)).length;

  // Handle task submission
  const handleSubmitTask = () => {
    if (!currentTask) return;

    // Validation - silent validation, no alerts
    if (!userAnswer.trim() || 
        (currentTask.practicalTask && (!projectUrl.trim() || !projectUrl.includes('github.com'))) || 
        !explanation.trim() || 
        explanation.length < 50) {
      return;
    }

    // Simulate approval - no alert popup
    setTimeout(() => {
      completeTask(currentTaskId, currentTask.payout);
      setUserAnswer('');
      setProjectUrl('');
      setExplanation('');
      setShowTaskSolver(false);
      
      // Move to next available task
      setCurrentTaskId(getNextTaskId());
    }, 1000);
  };

  const isTaskCompleted = (taskId: number) => {
    return completedTasks.has(`${selectedSkill}-${taskId}`);
  };

  const isTaskLocked = (taskId: number) => {
    if (taskId === 1) return false;
    return !isTaskCompleted(taskId - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Current Skill */}
            <div className="flex items-center space-x-4">
              {hasPassedSelectedSkill && selectedSkill ? (
                <>
                  <div className="flex items-center space-x-2 bg-[#00C896] px-4 py-2 rounded-lg">
                    <Code className="w-5 h-5 text-white" />
                    <span className="font-semibold text-white">{selectedSkill}</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    Task {completedCount} of 20 completed
                  </span>
                </>
              ) : null}
            </div>

            {/* Right: Wallet & Actions */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
                <DollarSign className="w-5 h-5 text-[#00C896]" />
                <span className="font-bold text-gray-900">PKR {walletBalance.toLocaleString()}</span>
              </div>
            
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Show all skills grid if no skill selected */}
        {!selectedSkill ? (
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
              <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">Task Marketplace</h1>
              <p className="text-base sm:text-lg text-gray-600">
                {passedSkills.length === 0 
                  ? 'Pass an evaluation to unlock tasks and start earning'
                  : 'Select a skill to view available tasks'}
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {skills.map((skill) => {
                const Icon = skill.icon;
                const isUnlocked = passedSkills.includes(skill.name);
                const skillCompletedCount = Array.from(completedTasks).filter(t => t.startsWith(skill.name)).length;
                const progressPercent = (skillCompletedCount / skill.totalTasks) * 100;
                
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: isUnlocked ? -8 : 0, scale: isUnlocked ? 1.03 : 1 }}
                    className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                      isUnlocked 
                        ? 'shadow-xl hover:shadow-2xl cursor-pointer' 
                        : 'shadow-md opacity-75'
                    }`}
                  >
                    {/* Lock Badge for Locked Skills */}
                    {!isUnlocked && (
                      <div className="absolute top-4 right-4 z-10">
                        <div className="bg-gray-900/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          Locked
                        </div>
                      </div>
                    )}

                    {/* Unlocked Badge */}
                    {isUnlocked && (
                      <div className="absolute top-4 right-4 z-10">
                        <div className="bg-green-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Unlocked
                        </div>
                      </div>
                    )}

                    <button
                      onClick={() => {
                        if (isUnlocked) {
                          setSelectedSkill(skill.name);
                          setCurrentTaskId(1);
                          setShowTaskSolver(false);
                        } else {
                          navigate(getEvaluationUrl(skill.name));
                        }
                      }}
                      className={`w-full h-full p-4 sm:p-6 text-left transition-all ${
                        isUnlocked
                          ? 'bg-white hover:bg-gray-50'
                          : 'bg-gray-100 cursor-pointer hover:bg-gray-200'
                      }`}
                    >
                      {/* Icon Container */}
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-3 sm:mb-4 ${
                        isUnlocked 
                          ? 'bg-gradient-to-br from-mint-100 to-mint-200' 
                          : 'bg-gray-200'
                      }`}>
                        <Icon 
                          className="w-6 h-6 sm:w-8 sm:h-8" 
                          style={{ color: isUnlocked ? skill.color : '#9CA3AF' }}
                        />
                      </div>

                      {/* Skill Name */}
                      <h3 className={`text-base sm:text-xl font-bold mb-1.5 sm:mb-2 ${
                        isUnlocked ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {skill.name}
                      </h3>

                      {/* Status Text */}
                      {isUnlocked ? (
                        <div className="space-y-3">
                          <p className="text-sm text-gray-600">
                            {skillCompletedCount} of {skill.totalTasks} tasks completed
                          </p>
                          
                          {/* Progress Bar */}
                          <div className="space-y-1">
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-mint-500 to-mint-600 transition-all duration-500"
                                style={{ width: `${progressPercent}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-xs text-gray-500">
                              <span>{Math.round(progressPercent)}% complete</span>
                              <span>PKR {(skillCompletedCount * 500).toLocaleString()}</span>
                            </div>
                          </div>

                          {/* Action Button */}
                          <div className="pt-2">
                            <div className="bg-gradient-to-r from-mint-500 to-mint-600 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-center flex items-center justify-center gap-2 whitespace-nowrap w-full sm:w-auto">
                              <Play className="w-4 h-4" />
                              Continue Tasks
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <p className="text-sm text-gray-500">
                            Pass evaluation to unlock
                          </p>
                          <div className="pt-2">
                            <div className="bg-gray-300 text-gray-600 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-center flex items-center justify-center gap-2">
                              <Award className="w-4 h-4" />
                              Take Evaluation
                            </div>
                          </div>
                        </div>
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Info Banner */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
              <div className="flex items-start space-x-3">
                <Lightbulb className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-blue-900 mb-2">How It Works</h3>
                  <ul className="space-y-2 text-sm text-blue-800">
                    <li className="flex items-start space-x-2">
                      <span className="font-bold">1.</span>
                      <span>Click on a <strong>locked skill</strong> to take the evaluation test</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="font-bold">2.</span>
                      <span>Pass the evaluation to <strong>unlock 20 tasks</strong> for that skill</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="font-bold">3.</span>
                      <span>Click on an <strong>unlocked skill</strong> to start completing tasks and earning money</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="font-bold">4.</span>
                      <span>Unlock multiple skills to access more tasks and maximize your earnings</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
          {/* Back Button - Full Width */}
        

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Sidebar: Task Timeline Only */}
          <div className="md:col-span-3 space-y-6">
            {/* Task Timeline */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg border border-gray-100 p-5">
              <div className="mb-4">
                <h3 className="font-bold text-gray-900 mb-2 text-lg">Task Progress</h3>
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>{Array.from(completedTasks).filter(t => t.startsWith(selectedSkill)).length} completed</span>
                  <span>{skillTasks.length} total</span>
                </div>
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1 custom-scrollbar">
                {skillTasks.map((task) => {
                  const completed = isTaskCompleted(task.id);
                  const locked = isTaskLocked(task.id);
                  const isCurrent = task.id === currentTaskId;
                  
                  return (
                    <motion.button
                      key={task.id}
                      whileHover={{ scale: locked ? 1 : 1.02 }}
                      onClick={() => {
                        if (!locked) {
                          setCurrentTaskId(task.id);
                          setShowTaskSolver(false);
                        }
                      }}
                      disabled={locked}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                        isCurrent
                          ? 'bg-[#00C896] text-white ring-2 ring-[#00C896] ring-offset-2'
                          : completed
                          ? 'bg-green-50 text-green-700'
                          : locked
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        {completed ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : locked ? (
                          <Lock className="w-5 h-5" />
                        ) : task.isProject ? (
                          <Star className="w-5 h-5" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs">
                            {task.id}
                          </div>
                        )}
                        <div className="text-left">
                          <div className="text-sm font-medium">Task {task.id}</div>
                          {task.isProject && (
                            <div className="text-xs opacity-75">Final Project</div>
                          )}
                        </div>
                      </div>
                      <div className="text-xs font-semibold">
                        PKR {(task.payout / 1000).toFixed(1)}k
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content: Task Details */}
          <div className="md:col-span-9 mt-6 md:mt-0">
            {passedSkills.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">No Skills Unlocked Yet</h2>
                <p className="text-gray-600 mb-6">
                  You need to pass a skill evaluation assessment to unlock tasks and start earning.
                </p>
                <button
                  onClick={() => navigate('/earning/evaluation')}
                  className="bg-mint-600 text-white px-6 py-3 rounded-lg hover:bg-mint-700 transition-colors"
                >
                  Take Evaluation Test
                </button>
              </div>
            ) : !hasPassedSelectedSkill && selectedSkill ? (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <Lock className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Skill Locked: {selectedSkill}</h2>
                <p className="text-gray-600 mb-6">
                  You haven't passed the evaluation for {selectedSkill} yet. Take the evaluation test to unlock these tasks.
                </p>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => navigate(getEvaluationUrl(selectedSkill))}
                    className="bg-mint-600 text-white px-6 py-3 rounded-lg hover:bg-mint-700 transition-colors flex items-center gap-2"
                  >
                    <Award className="w-5 h-5" />
                    Take {selectedSkill} Evaluation
                  </button>
                  <button
                    onClick={() => setSelectedSkill(passedSkills[0])}
                    className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    View My Unlocked Skills
                  </button>
                </div>
              </div>
            ) : !showTaskSolver ? (
              /* Task Overview */
              <div className="bg-white rounded-xl shadow-sm p-8">
                {currentTask && (
                  <>
                    {/* Task Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h1 className="text-3xl font-bold text-gray-900">
                            {currentTask.title}
                          </h1>
                          {currentTask.isProject && (
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold flex items-center space-x-1">
                              <Star className="w-4 h-4" />
                              <span>FINAL PROJECT</span>
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className={`px-2 py-1 rounded ${
                            currentTask.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                            currentTask.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {currentTask.difficulty}
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{currentTask.estimatedTime}</span>
                          </span>
                          <span className="flex items-center space-x-1 text-[#00C896] font-semibold">
                            <DollarSign className="w-4 h-4" />
                            <span>PKR {currentTask.payout.toLocaleString()}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Task Description */}
                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                      <p className="text-gray-700 leading-relaxed">
                        {currentTask.description}
                      </p>
                    </div>

                    {/* Technologies */}
                    {currentTask?.technologies && (
                      <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-2">Technologies Required</h3>
                        <div className="flex flex-wrap gap-2">
                          {currentTask.technologies?.map((tech, idx) => (
                            <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Task Question */}
                    <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                      <h3 className="font-semibold text-blue-900 mb-2 flex items-center space-x-2">
                        <FileCode className="w-5 h-5" />
                        <span>Problem Statement</span>
                      </h3>
                      <p className="text-blue-800">
                        {currentTask.question}
                      </p>
                    </div>

                    {/* Hints */}
                    {currentTask.hints && currentTask.hints.length > 0 && (
                      <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                          <BookOpen className="w-5 h-5" />
                          <span>Hints</span>
                        </h3>
                        <ul className="space-y-2">
                          {currentTask.hints.map((hint, index) => (
                            <li key={index} className="flex items-start space-x-2 text-gray-700">
                              <span className="text-[#00C896] font-bold">•</span>
                              <span>{hint}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowTaskSolver(true)}
                        disabled={isTaskCompleted(currentTask.id)}
                        className={`flex-1 py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 ${
                          isTaskCompleted(currentTask.id)
                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-[#00C896] to-[#00A076] text-white hover:shadow-xl'
                        }`}
                      >
                        {isTaskCompleted(currentTask.id) ? (
                          <>
                            <CheckCircle className="w-6 h-6" />
                            <span>Task Completed</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-6 h-6" />
                            <span>Start Solving</span>
                          </>
                        )}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setCurrentTaskForHelp(currentTask);
                          setShowHelpModal(true);
                        }}
                        className="px-6 py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2 bg-blue-50 text-blue-600 hover:bg-blue-100 border-2 border-blue-200"
                      >
                        <HelpCircle className="w-6 h-6" />
                        <span>Help</span>
                      </motion.button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              /* Task Solver Interface */
              <div className="bg-white rounded-xl shadow-sm p-8">
                {currentTask && (
                  <>
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Solve: {currentTask.title}
                      </h2>
                      <p className="text-gray-600">{currentTask.question}</p>
                    </div>

                    {/* Key Concepts */}
                    <div className="mb-6 p-4 rounded-lg border-2 bg-blue-50 border-blue-200">
                      <div className="flex items-center space-x-2">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold text-blue-800">
                          Key Concepts to Demonstrate
                        </span>
                      </div>
                      <p className="text-sm mt-1 text-blue-700">
                        Your solution will be evaluated based on: {currentTask.description?.split(': ')[1]?.split('.')[0] || 'core concepts'}
                      </p>
                      <p className="text-xs mt-2 text-blue-600">
                        ⚠️ If concepts are not clearly demonstrated, you'll receive: "Your concept is not clear, please review the topic and resubmit."
                      </p>
                    </div>

                    {/* Technologies */}
                    {currentTask?.technologies && (
                      <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-2">Required Technologies</h3>
                        <div className="flex flex-wrap gap-2">
                          {currentTask.technologies?.map((tech, idx) => (
                            <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Code Solution - File Upload */}
                    <div className="mb-6">
                      <label className="block font-semibold text-gray-900 mb-2">
                        Your Code Solution *
                      </label>
                      <div className="space-y-4">
                        <CodeFileUpload onFileUpload={handleFileUpload} />
                      </div>
                    </div>

                    {/* Project URL */}
                    {currentTask.practicalTask && (
                      <div className="mb-6">
                        <label className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                          <Link className="w-5 h-5" />
                          <span>Project URL </span>
                        </label>
                        <input
                          type="url"
                          value={projectUrl}
                          onChange={(e) => setProjectUrl(e.target.value)}
                          placeholder="https://github.com/username/repository"
                          className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-[#00C896] focus:outline-none"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          ⚠️ Only GitHub repository links are accepted
                        </p>
                      </div>
                    )}

                    {/* Explanation */}
                    <div className="mb-6">
                      <label className="block font-semibold text-gray-900 mb-2">
                        Solution Explanation * (Minimum 50 characters)
                      </label>
                      <textarea
                        value={explanation}
                        onChange={(e) => setExplanation(e.target.value)}
                        placeholder="Explain your solution approach, key concepts implemented, and how you solved the problem..."
                        className={`w-full h-32 p-4 border-2 rounded-lg focus:outline-none text-sm ${
                          explanation.length < 50 && explanation.length > 0 
                            ? 'border-red-300 focus:border-red-500' 
                            : 'border-gray-200 focus:border-[#00C896]'
                        }`}
                      />
                      <div className="flex justify-between items-center mt-1">
                        <p className={`text-xs ${
                          explanation.length < 50 ? 'text-red-500' : 'text-gray-500'
                        }`}>
                          {explanation.length < 50 
                            ? `${50 - explanation.length} more characters needed` 
                            : `${explanation.length} characters`}
                        </p>
                        {explanation.length >= 50 && (
                          <span className="text-xs text-green-600">✓ Meets minimum requirement</span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowTaskSolver(false)}
                        className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
                      >
                        Back to Task Details
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSubmitTask}
                        className="flex-1 py-3 bg-gradient-to-r from-[#00C896] to-[#00A076] text-white rounded-lg font-semibold hover:shadow-xl flex items-center justify-center space-x-2"
                      >
                        <Send className="w-5 h-5" />
                        <span>Submit Solution</span>
                      </motion.button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        </div>
        )}

        {/* Payment Transfer Modal */}
        {showPaymentTransfer && pendingPayments.length > 0 && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Task Completed! 🎉</h3>
                <p className="text-gray-600">Your solution has been approved. Transfer earnings to your wallet?</p>
              </div>

              <div className="space-y-3 mb-6">
                {pendingPayments.map((payment) => (
                  <div key={payment.taskId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Task {payment.taskId}</p>
                      <p className="text-sm text-gray-500">{selectedSkill}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">PKR {payment.amount.toLocaleString()}</p>
                      <button
                        onClick={() => handleTransferToWallet(payment.taskId, payment.amount)}
                        className="mt-1 px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 flex items-center space-x-1"
                      >
                        <Wallet className="w-3 h-3" />
                        <span>Transfer</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowPaymentTransfer(false)}
                  className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Later
                </button>
                <button
                  onClick={handleTransferAll}
                  className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center space-x-2 font-medium"
                >
                  <Wallet className="w-4 h-4" />
                  <span>Transfer All</span>
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Toast */}
        {toast.show && (
          <div className="fixed bottom-4 right-4 z-50 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg text-sm">
            {toast.message}
          </div>
        )}
      </div>

      {/* Help Modal */}
      {showHelpModal && currentTaskForHelp && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <HelpCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Need Help?</h2>
                    <p className="text-blue-100 text-sm">Task: {currentTaskForHelp.title}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowHelpModal(false)}
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Quick Tips */}
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                <div className="flex items-start space-x-3">
                  <Lightbulb className="w-6 h-6 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-yellow-900 mb-2">Quick Tips</h3>
                    <ul className="space-y-2 text-sm text-yellow-800">
                      <li className="flex items-start space-x-2">
                        <span className="font-bold">•</span>
                        <span>Read the problem statement carefully and understand all requirements</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="font-bold">•</span>
                        <span>Review the key concepts that need to be demonstrated</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="font-bold">•</span>
                        <span>Test your solution thoroughly before submitting</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="font-bold">•</span>
                        <span>Make sure your code is well-commented and follows best practices</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Hints Section */}
              {currentTaskForHelp.hints && currentTaskForHelp.hints.length > 0 && (
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                  <h3 className="font-bold text-blue-900 mb-3 flex items-center space-x-2">
                    <BookOpen className="w-5 h-5" />
                    <span>Hints for This Task</span>
                  </h3>
                  <ul className="space-y-2">
                    {currentTaskForHelp.hints.map((hint, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-blue-800">
                        <span className="font-bold text-blue-600">{index + 1}.</span>
                        <span>{hint}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Resources */}
              <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-lg">
                <h3 className="font-bold text-green-900 mb-3">Recommended Resources</h3>
                <div className="space-y-2 text-sm text-green-800">
                  <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-green-600">
                    <ChevronRight className="w-4 h-4" />
                    <span>MDN Web Docs - Comprehensive web development documentation</span>
                  </a>
                  <a href="https://stackoverflow.com" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-green-600">
                    <ChevronRight className="w-4 h-4" />
                    <span>Stack Overflow - Community Q&A</span>
                  </a>
                  <a href="https://www.w3schools.com" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-green-600">
                    <ChevronRight className="w-4 h-4" />
                    <span>W3Schools - Tutorials and references</span>
                  </a>
                </div>
              </div>

              {/* Contact Support */}
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg">
                <h3 className="font-bold text-gray-900 mb-2">Still Need Help?</h3>
                <p className="text-sm text-gray-600 mb-3">
                  If you're still stuck after reviewing the hints and resources, you can reach out to our support team.
                </p>
                <button className="w-full bg-gradient-to-r from-mint-600 to-mint-700 text-white py-3 rounded-lg hover:shadow-lg transition-shadow font-semibold">
                  Contact Support Team
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default TaskMarketplaceNew;
