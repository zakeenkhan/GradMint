export interface Company {
  id: string;
  name: string;
  logo?: string;
  industry: string;
  location: string;
  rating: number;
  reviewCount: number;
  openRoles: number;
  verified: boolean;
  description: string;
  size: string;
  website?: string;
  address?: string;
  email?: string;
  phone?: string;
  benefits?: string[];
}

export const companiesData: Company[] = [
  {
    id: 'COMP001',
    name: 'TechVision Solutions',
    industry: 'IT & Software',
    location: 'Blue Area, Islamabad',
    rating: 4.8,
    reviewCount: 45,
    openRoles: 8,
    verified: true,
    description: 'Leading software development company specializing in AI and cloud solutions',
    size: '50-100 employees',
    website: 'https://techvision.com',
    address: 'Plot 23, Blue Area, Islamabad',
  },
  {
    id: 'COMP002',
    name: 'CyberSecure Pakistan',
    industry: 'Cybersecurity',
    location: 'F-10, Islamabad',
    rating: 4.6,
    reviewCount: 32,
    openRoles: 5,
    verified: true,
    description: 'Cybersecurity firm protecting businesses across Pakistan',
    size: '20-50 employees'
  },
  {
    id: 'COMP003',
    name: 'Invogue Solutions',
    industry: 'Web Development',
    location: 'G-11, Islamabad',
    rating: 4.9,
    reviewCount: 67,
    openRoles: 12,
    verified: true,
    description: 'Creative design agency crafting beautiful digital experiences',
    size: '10-50 employees'
  },
  {
    id: 'COMP004',
    name: 'DataMinds AI',
    industry: 'AI & Machine Learning',
    location: 'Blue Area, Islamabad',
    rating: 4.7,
    reviewCount: 28,
    openRoles: 6,
    verified: true,
    description: 'AI research and development company building next-gen solutions',
    size: '30-50 employees'
  },
  { id: 'COMP005', name: 'ByteForge Labs', industry: 'Web Development', location: 'F-8, Islamabad', rating: 4.5, reviewCount: 24, openRoles: 4, verified: true, description: 'Full‑stack web development studio delivering modern apps', size: '20-50 employees' },
  { id: 'COMP006', name: 'CloudNest Solutions', industry: 'Cloud Computing', location: 'I-8, Islamabad', rating: 4.4, reviewCount: 19, openRoles: 3, verified: true, description: 'Cloud migration and SRE services for startups and SMEs', size: '10-20 employees' },
  { id: 'COMP007', name: 'SecureNet Defenders', industry: 'Cybersecurity', location: 'G-9, Islamabad', rating: 4.6, reviewCount: 36, openRoles: 5, verified: true, description: 'Blue team, red team and SOC services', size: '20-50 employees' },
  { id: 'COMP008', name: 'Alpha UX Studio', industry: 'UI/UX Design', location: 'F-7, Islamabad', rating: 4.7, reviewCount: 41, openRoles: 7, verified: true, description: 'Human‑centered product design and research', size: '10-20 employees' },
  { id: 'COMP009', name: 'FinMint Tech', industry: 'FinTech', location: 'Blue Area, Islamabad', rating: 4.3, reviewCount: 22, openRoles: 4, verified: true, description: 'Payments, wallets and risk scoring for local businesses', size: '20-50 employees' },
  { id: 'COMP010', name: 'DevOps Hive', industry: 'DevOps', location: 'H-9, Islamabad', rating: 4.5, reviewCount: 18, openRoles: 3, verified: true, description: 'CI/CD, observability and platform engineering', size: '10-20 employees' },
  { id: 'COMP011', name: 'MobileCraft', industry: 'Mobile Development', location: 'G-8, Islamabad', rating: 4.4, reviewCount: 21, openRoles: 4, verified: true, description: 'Native and cross‑platform mobile apps', size: '20-50 employees' },
  { id: 'COMP012', name: 'DataCraft Analytics', industry: 'Data Science', location: 'I-9, Islamabad', rating: 4.6, reviewCount: 29, openRoles: 6, verified: true, description: 'Analytics, ML pipelines and BI dashboards', size: '30-50 employees' },
  { id: 'COMP013', name: 'EduSpark EdTech', industry: 'EdTech', location: 'G-11, Islamabad', rating: 4.2, reviewCount: 14, openRoles: 3, verified: true, description: 'Digital learning platforms and content', size: '10-20 employees' },
  { id: 'COMP014', name: 'RetailX E‑commerce', industry: 'E-commerce', location: 'F-10, Islamabad', rating: 4.1, reviewCount: 12, openRoles: 2, verified: false, description: 'Omnichannel commerce experiences', size: '20-50 employees' },
  { id: 'COMP015', name: 'GreenChain Labs', industry: 'Blockchain', location: 'E-11, Islamabad', rating: 4.3, reviewCount: 17, openRoles: 3, verified: true, description: 'Smart contracts and digital identity', size: '10-20 employees' },
  { id: 'COMP016', name: 'AdPulse Digital', industry: 'Digital Marketing', location: 'F-6, Islamabad', rating: 4.0, reviewCount: 11, openRoles: 2, verified: false, description: 'Performance marketing and brand strategy', size: '10-20 employees' },
  { id: 'COMP017', name: 'TwinCity Soft', industry: 'IT & Software', location: 'Saddar, Rawalpindi', rating: 4.2, reviewCount: 20, openRoles: 5, verified: true, description: 'Enterprise software and integration', size: '20-50 employees' },
  { id: 'COMP018', name: 'Bahria Dev Works', industry: 'Web Development', location: 'Bahria Town, Rawalpindi', rating: 4.5, reviewCount: 23, openRoles: 4, verified: true, description: 'Web apps and storefront implementations', size: '20-50 employees' },
  { id: 'COMP019', name: 'DHA Tech Park', industry: 'AI & Machine Learning', location: 'DHA, Rawalpindi', rating: 4.4, reviewCount: 16, openRoles: 3, verified: true, description: 'ML research and applied AI', size: '30-50 employees' },
  { id: 'COMP020', name: 'Satellite Systems', industry: 'Cybersecurity', location: 'Satellite Town, Rawalpindi', rating: 4.3, reviewCount: 15, openRoles: 3, verified: true, description: 'Security audits and compliance', size: '10-20 employees' },
  { id: 'COMP021', name: 'MarketSquare IT', industry: 'IT & Software', location: 'Commercial Market, Rawalpindi', rating: 4.1, reviewCount: 13, openRoles: 2, verified: false, description: 'Custom ERP and POS solutions', size: '10-20 employees' },
  { id: 'COMP022', name: 'Route51 Analytics', industry: 'Data Science', location: 'Peshawar Road, Rawalpindi', rating: 4.2, reviewCount: 10, openRoles: 2, verified: true, description: 'Data engineering and analytics consulting', size: '10-20 employees' },
  { id: 'COMP023', name: 'Chaklala Digital', industry: 'Digital Marketing', location: 'Chaklala, Rawalpindi', rating: 4.0, reviewCount: 9, openRoles: 2, verified: false, description: 'Creative and performance campaigns', size: '10-20 employees' }
];
