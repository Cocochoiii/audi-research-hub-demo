import bcrypt from 'bcryptjs';
import type { User, Study, TrendItem, ActivityLog, Notification } from '../types';

// In-memory database
class Database {
  users: User[] = [];
  studies: Study[] = [];
  trends: TrendItem[] = [];
  activities: ActivityLog[] = [];
  notifications: Notification[] = [];
  refreshTokens: Map<string, { userId: string; expiresAt: Date }> = new Map();

  constructor() {
    this.seed();
  }

  private seed() {
    // Seed users
    this.users = [
      { id: 'user-1', email: 'coco.choi@audi.com', name: 'Coco Choi', passwordHash: bcrypt.hashSync('Admin@123', 10), role: 'admin', department: 'Innovation Research', title: 'Research Director', avatar: null, isActive: true, createdAt: new Date('2023-01-15'), updatedAt: new Date() },
      { id: 'user-2', email: 'li.wei@audi.com', name: 'Dr. Li Wei', passwordHash: bcrypt.hashSync('Research@123', 10), role: 'researcher', department: 'Consumer Insights', title: 'Senior Researcher', avatar: null, isActive: true, createdAt: new Date('2023-02-20'), updatedAt: new Date() },
      { id: 'user-3', email: 'zhang.mei@audi.com', name: 'Zhang Mei', passwordHash: bcrypt.hashSync('Analyst@123', 10), role: 'analyst', department: 'Market Analysis', title: 'Data Analyst', avatar: null, isActive: true, createdAt: new Date('2023-03-10'), updatedAt: new Date() },
      { id: 'user-4', email: 'wang.jun@audi.com', name: 'Wang Jun', passwordHash: bcrypt.hashSync('Research@123', 10), role: 'researcher', department: 'Product Research', title: 'Researcher', avatar: null, isActive: true, createdAt: new Date('2023-04-05'), updatedAt: new Date() },
      { id: 'user-5', email: 'chen.yi@audi.com', name: 'Chen Yi', passwordHash: bcrypt.hashSync('Viewer@123', 10), role: 'viewer', department: 'Strategy', title: 'Strategy Manager', avatar: null, isActive: true, createdAt: new Date('2023-05-12'), updatedAt: new Date() },
    ];

    // Seed studies
    this.studies = [
      {
        id: 'study-1', title: 'China NEV Consumer Behavior 2024', description: 'Comprehensive study on Chinese consumers\' attitudes and behaviors toward New Energy Vehicles in the premium segment.',
        summary: 'This research explores the evolving landscape of NEV adoption among Chinese consumers, with particular focus on premium brand preferences, charging infrastructure concerns, and purchase decision factors.',
        category: 'consumer-insights', status: 'completed', accessLevel: 'internal', year: 2024, quarter: 'Q1', region: ['China', 'Asia Pacific'],
        authors: [{ id: 'user-2', name: 'Dr. Li Wei', email: 'li.wei@audi.com', department: 'Consumer Insights' }],
        tags: ['NEV', 'Consumer Behavior', 'China', 'Premium Segment', 'Electric Vehicles'], methodology: 'Mixed methods: Online survey (n=5000) + Focus groups (n=120)', sampleSize: 5120,
        isFeatured: true, viewCount: 1847, downloadCount: 342,
        findings: [
          { id: 'f1', title: 'Range Anxiety Declining', description: 'Only 23% of potential NEV buyers cite range anxiety as primary concern, down from 45% in 2022', impact: 'high' },
          { id: 'f2', title: 'Premium Brand Loyalty', description: '78% of luxury car owners prefer established premium brands for their first EV purchase', impact: 'high' },
          { id: 'f3', title: 'Charging Infrastructure', description: 'Home charging availability is the #1 purchase enabler for urban consumers', impact: 'medium' },
        ],
        documents: [
          { id: 'd1', name: 'NEV Consumer Study Full Report.pdf', type: 'pdf', size: 15728640, url: '/docs/nev-study.pdf', uploadedAt: new Date('2024-02-15'), uploadedBy: 'user-2' },
          { id: 'd2', name: 'Executive Summary Presentation.pptx', type: 'pptx', size: 8388608, url: '/docs/nev-exec.pptx', uploadedAt: new Date('2024-02-15'), uploadedBy: 'user-2' },
        ],
        metrics: [
          { id: 'm1', label: 'NEV Purchase Intent', value: 67, unit: '%', trend: 'up', change: 12 },
          { id: 'm2', label: 'Brand Awareness - Audi EV', value: 82, unit: '%', trend: 'up', change: 8 },
          { id: 'm3', label: 'Consideration Rate', value: 45, unit: '%', trend: 'stable', change: 2 },
        ],
        createdAt: new Date('2024-01-10'), updatedAt: new Date('2024-02-20'),
      },
      {
        id: 'study-2', title: 'Gen Z Mobility Preferences Study', description: 'Understanding how Generation Z views mobility, car ownership, and transportation in urban China.',
        summary: 'Deep dive into Gen Z attitudes toward personal mobility, including shared mobility preferences, sustainability concerns, and brand perception.',
        category: 'market-trends', status: 'completed', accessLevel: 'public', year: 2024, quarter: 'Q1', region: ['China'],
        authors: [{ id: 'user-3', name: 'Zhang Mei', email: 'zhang.mei@audi.com', department: 'Market Analysis' }, { id: 'user-2', name: 'Dr. Li Wei', email: 'li.wei@audi.com', department: 'Consumer Insights' }],
        tags: ['Gen Z', 'Mobility', 'Urban', 'Sustainability', 'Young Consumers'], methodology: 'Digital ethnography + Social listening + Survey', sampleSize: 3500,
        isFeatured: true, viewCount: 2156, downloadCount: 567,
        findings: [
          { id: 'f1', title: 'Ownership vs Access', description: '45% of urban Gen Z prefer access over ownership for mobility solutions', impact: 'high' },
          { id: 'f2', title: 'Sustainability Priority', description: 'Environmental impact is a top-3 consideration for 68% of respondents', impact: 'high' },
        ],
        documents: [{ id: 'd1', name: 'Gen Z Mobility Report.pdf', type: 'pdf', size: 12582912, url: '/docs/genz.pdf', uploadedAt: new Date('2024-03-01'), uploadedBy: 'user-3' }],
        metrics: [{ id: 'm1', label: 'Car Ownership Intent', value: 55, unit: '%', trend: 'down', change: -8 }],
        createdAt: new Date('2024-01-20'), updatedAt: new Date('2024-03-05'),
      },
      {
        id: 'study-3', title: 'Premium Segment Competitive Analysis', description: 'Comprehensive competitive landscape analysis of the premium automotive segment in China.',
        category: 'competitor-analysis', status: 'completed', accessLevel: 'restricted', year: 2024, quarter: 'Q1', region: ['China'],
        authors: [{ id: 'user-4', name: 'Wang Jun', email: 'wang.jun@audi.com', department: 'Product Research' }],
        tags: ['Competition', 'Premium Segment', 'BBA', 'Market Share'], methodology: 'Market data analysis + Expert interviews', sampleSize: 0,
        isFeatured: false, viewCount: 892, downloadCount: 234,
        findings: [{ id: 'f1', title: 'Market Share Shifts', description: 'Chinese domestic brands gaining 3.2% market share in premium segment YoY', impact: 'high' }],
        documents: [], metrics: [],
        createdAt: new Date('2024-02-01'), updatedAt: new Date('2024-02-28'),
      },
      {
        id: 'study-4', title: 'Digital Customer Journey Mapping', description: 'End-to-end analysis of the digital customer journey for Audi customers in China.',
        category: 'digital-experience', status: 'in-progress', accessLevel: 'internal', year: 2024, quarter: 'Q2', region: ['China'],
        authors: [{ id: 'user-1', name: 'Coco Choi', email: 'coco.choi@audi.com', department: 'Innovation Research' }],
        tags: ['Digital', 'Customer Journey', 'UX', 'Touchpoints', 'Omnichannel'], methodology: 'User journey analysis + Analytics review', sampleSize: 2800,
        isFeatured: true, viewCount: 1245, downloadCount: 189,
        findings: [], documents: [], metrics: [],
        createdAt: new Date('2024-03-01'), updatedAt: new Date('2024-03-15'),
      },
      {
        id: 'study-5', title: 'ADAS Feature Perception Study', description: 'Consumer perception and usage patterns of Advanced Driver Assistance Systems.',
        category: 'product-research', status: 'completed', accessLevel: 'internal', year: 2023, quarter: 'Q4', region: ['China', 'Germany'],
        authors: [{ id: 'user-2', name: 'Dr. Li Wei', email: 'li.wei@audi.com', department: 'Consumer Insights' }],
        tags: ['ADAS', 'Autonomous Driving', 'Safety', 'Technology Adoption'], methodology: 'In-car observation + Surveys', sampleSize: 1500,
        isFeatured: false, viewCount: 756, downloadCount: 145,
        findings: [{ id: 'f1', title: 'Trust in ADAS', description: '72% of users trust ADAS features after 3 months of ownership', impact: 'medium' }],
        documents: [], metrics: [],
        createdAt: new Date('2023-10-15'), updatedAt: new Date('2023-12-20'),
      },
      {
        id: 'study-6', title: 'Brand Perception Tracking Q1 2024', description: 'Quarterly brand health and perception tracking study.',
        category: 'brand-strategy', status: 'completed', accessLevel: 'internal', year: 2024, quarter: 'Q1', region: ['China'],
        authors: [{ id: 'user-3', name: 'Zhang Mei', email: 'zhang.mei@audi.com', department: 'Market Analysis' }],
        tags: ['Brand Health', 'Perception', 'Tracking', 'KPIs'], methodology: 'Online panel survey', sampleSize: 8000,
        isFeatured: false, viewCount: 2341, downloadCount: 423,
        findings: [], documents: [], metrics: [{ id: 'm1', label: 'Brand Awareness', value: 94, unit: '%', trend: 'stable', change: 0 }],
        createdAt: new Date('2024-01-01'), updatedAt: new Date('2024-04-05'),
      },
      {
        id: 'study-7', title: 'Sustainability & ESG Consumer Study', description: 'How sustainability and ESG factors influence premium car purchase decisions.',
        category: 'sustainability', status: 'in-progress', accessLevel: 'public', year: 2024, quarter: 'Q2', region: ['Global'],
        authors: [{ id: 'user-1', name: 'Coco Choi', email: 'coco.choi@audi.com', department: 'Innovation Research' }, { id: 'user-2', name: 'Dr. Li Wei', email: 'li.wei@audi.com', department: 'Consumer Insights' }],
        tags: ['ESG', 'Sustainability', 'Green Mobility', 'Carbon Footprint'], methodology: 'Global survey + Expert panels', sampleSize: 12000,
        isFeatured: false, viewCount: 678, downloadCount: 98,
        findings: [], documents: [], metrics: [],
        createdAt: new Date('2024-03-15'), updatedAt: new Date('2024-04-01'),
      },
      {
        id: 'study-8', title: 'In-Car Digital Services Usage Analysis', description: 'Analysis of connected services usage patterns and preferences.',
        category: 'technology', status: 'completed', accessLevel: 'internal', year: 2023, quarter: 'Q3', region: ['China', 'Europe'],
        authors: [{ id: 'user-4', name: 'Wang Jun', email: 'wang.jun@audi.com', department: 'Product Research' }],
        tags: ['Connected Car', 'Digital Services', 'Infotainment', 'Subscription'], methodology: 'Telemetry data analysis + User surveys', sampleSize: 25000,
        isFeatured: false, viewCount: 1123, downloadCount: 267,
        findings: [{ id: 'f1', title: 'Navigation Usage', description: 'Built-in navigation used by 78% of owners vs smartphone mirroring', impact: 'medium' }],
        documents: [], metrics: [],
        createdAt: new Date('2023-07-01'), updatedAt: new Date('2023-09-30'),
      },
      {
        id: 'study-9', title: 'Customer Journey Pain Points Analysis', description: 'Identification and prioritization of customer pain points across the ownership journey.',
        category: 'customer-journey', status: 'completed', accessLevel: 'restricted', year: 2024, quarter: 'Q1', region: ['China'],
        authors: [{ id: 'user-1', name: 'Coco Choi', email: 'coco.choi@audi.com', department: 'Innovation Research' }],
        tags: ['Pain Points', 'CX', 'Service', 'Ownership Experience'], methodology: 'Customer interviews + NPS analysis', sampleSize: 2000,
        isFeatured: false, viewCount: 567, downloadCount: 134,
        findings: [], documents: [], metrics: [],
        createdAt: new Date('2024-01-05'), updatedAt: new Date('2024-02-28'),
      },
      {
        id: 'study-10', title: 'Future Mobility Scenarios 2030', description: 'Strategic foresight study on mobility scenarios for the next decade.',
        category: 'market-trends', status: 'draft', accessLevel: 'confidential', year: 2024, quarter: 'Q2', region: ['Global'],
        authors: [{ id: 'user-1', name: 'Coco Choi', email: 'coco.choi@audi.com', department: 'Innovation Research' }, { id: 'user-5', name: 'Chen Yi', email: 'chen.yi@audi.com', department: 'Strategy' }],
        tags: ['Future', 'Scenarios', 'Strategy', '2030', 'Foresight'], methodology: 'Scenario planning + Delphi method', sampleSize: 0,
        isFeatured: false, viewCount: 234, downloadCount: 45,
        findings: [], documents: [], metrics: [],
        createdAt: new Date('2024-04-01'), updatedAt: new Date('2024-04-10'),
      },
    ];

    // Seed trends
    this.trends = [
      { id: 'trend-1', name: 'Solid-State Batteries', description: 'Next-generation battery technology promising higher energy density and faster charging', ring: 'trial', quadrant: 'techniques', movement: 'up', isNew: false, tags: ['EV', 'Battery', 'Technology'], createdAt: new Date('2024-01-01'), updatedAt: new Date() },
      { id: 'trend-2', name: 'Vehicle-to-Grid (V2G)', description: 'Bidirectional charging enabling EVs to supply power back to the grid', ring: 'assess', quadrant: 'techniques', movement: 'up', isNew: true, tags: ['EV', 'Energy', 'Grid'], createdAt: new Date('2024-03-01'), updatedAt: new Date() },
      { id: 'trend-3', name: 'Level 3 Autonomous Driving', description: 'Conditional automation allowing hands-off driving in specific conditions', ring: 'adopt', quadrant: 'techniques', movement: 'stable', isNew: false, tags: ['Autonomous', 'ADAS', 'Safety'], createdAt: new Date('2023-06-01'), updatedAt: new Date() },
      { id: 'trend-4', name: 'Digital Twin Manufacturing', description: 'Virtual replicas of physical manufacturing processes for optimization', ring: 'adopt', quadrant: 'platforms', movement: 'stable', isNew: false, tags: ['Manufacturing', 'Digital', 'Optimization'], createdAt: new Date('2023-01-01'), updatedAt: new Date() },
      { id: 'trend-5', name: 'Generative AI for Design', description: 'AI-assisted automotive design and engineering', ring: 'trial', quadrant: 'tools', movement: 'up', isNew: true, tags: ['AI', 'Design', 'Innovation'], createdAt: new Date('2024-02-01'), updatedAt: new Date() },
      { id: 'trend-6', name: 'Software-Defined Vehicles', description: 'Vehicle functionality primarily determined by software rather than hardware', ring: 'adopt', quadrant: 'platforms', movement: 'up', isNew: false, tags: ['Software', 'Architecture', 'OTA'], createdAt: new Date('2023-06-01'), updatedAt: new Date() },
      { id: 'trend-7', name: 'Hydrogen Fuel Cells', description: 'Alternative zero-emission powertrain technology', ring: 'hold', quadrant: 'techniques', movement: 'down', isNew: false, tags: ['Hydrogen', 'Alternative Fuel', 'Zero Emission'], createdAt: new Date('2022-01-01'), updatedAt: new Date() },
      { id: 'trend-8', name: 'AR Head-Up Displays', description: 'Augmented reality windshield displays for navigation and information', ring: 'trial', quadrant: 'tools', movement: 'up', isNew: false, tags: ['AR', 'HUD', 'UX'], createdAt: new Date('2023-09-01'), updatedAt: new Date() },
      { id: 'trend-9', name: 'Sustainable Materials', description: 'Recycled and bio-based materials for vehicle interiors', ring: 'adopt', quadrant: 'techniques', movement: 'up', isNew: false, tags: ['Sustainability', 'Materials', 'Interior'], createdAt: new Date('2023-03-01'), updatedAt: new Date() },
      { id: 'trend-10', name: 'Neural Network Voice Assistants', description: 'Advanced conversational AI for in-car experiences', ring: 'assess', quadrant: 'tools', movement: 'new', isNew: true, tags: ['AI', 'Voice', 'UX'], createdAt: new Date('2024-04-01'), updatedAt: new Date() },
      { id: 'trend-11', name: 'Rust for Automotive', description: 'Memory-safe programming language for vehicle software', ring: 'assess', quadrant: 'languages', movement: 'up', isNew: true, tags: ['Programming', 'Safety', 'Software'], createdAt: new Date('2024-01-15'), updatedAt: new Date() },
      { id: 'trend-12', name: 'AUTOSAR Adaptive', description: 'Standardized software platform for connected and autonomous vehicles', ring: 'adopt', quadrant: 'platforms', movement: 'stable', isNew: false, tags: ['AUTOSAR', 'Platform', 'Standard'], createdAt: new Date('2022-06-01'), updatedAt: new Date() },
    ];
  }
}

export const db = new Database();
