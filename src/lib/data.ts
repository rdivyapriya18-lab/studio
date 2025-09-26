import type { Member, Event, Resource } from './types';

export const members: Member[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    chapter: 'London',
    industry: 'Technology',
    companyName: 'Innovate Ltd.',
    website: 'innovate-ltd.com',
    description: 'Pioneering SaaS solutions for the future of work.',
    expertiseTags: ['#SaaS', '#Marketing', '#ProductManagement'],
    needs: ['Mentorship in scaling', 'Seed funding'],
    offers: ['Pro-bono marketing advice for startups'],
    avatarUrl: 'https://picsum.photos/seed/member1/200/200',
    avatarHint: 'woman smiling'
  },
  {
    id: '2',
    name: 'Brenda Smith',
    chapter: 'New York',
    industry: 'Finance',
    companyName: 'Capital Gains Inc.',
    website: 'capitalgains.com',
    description: 'Investment strategies for modern entrepreneurs.',
    expertiseTags: ['#Finance', '#Investment', '#Startups'],
    needs: ['Tech co-founder', 'Networking opportunities'],
    offers: ['Financial modeling workshops'],
    avatarUrl: 'https://picsum.photos/seed/member2/200/200',
    avatarHint: 'woman portrait'
  },
  {
    id: '3',
    name: 'Carla Davis',
    chapter: 'London',
    industry: 'E-commerce',
    companyName: 'ShopSphere',
    website: 'shopsphere.co',
    description: 'Building the next generation of online marketplaces.',
    expertiseTags: ['#E-commerce', '#SupplyChain', '#Logistics'],
    needs: ['Logistics partners', 'UI/UX designers'],
    offers: ['E-commerce platform consulting'],
    avatarUrl: 'https://picsum.photos/seed/member3/200/200',
    avatarHint: 'person thinking'
  },
  {
    id: '4',
    name: 'Diana Miller',
    chapter: 'New York',
    industry: 'Healthcare',
    companyName: 'Wellness Hub',
    website: 'wellnesshub.io',
    description: 'Digital solutions for mental and physical well-being.',
    expertiseTags: ['#Healthcare', '#Wellness', '#Telemedicine'],
    needs: ['Mobile app developers', 'Medical advisors'],
    offers: ['Corporate wellness programs'],
    avatarUrl: 'https://picsum.photos/seed/member4/200/200',
    avatarHint: 'doctor smiling'
  },
];

export const events: Event[] = [
  {
    id: '1',
    title: 'London Chapter: Annual Networking Gala',
    chapter: 'London',
    date: '2024-10-26',
    time: '18:00',
    timezone: 'GMT',
    location: 'The Shard, London',
    imageUrl: 'https://picsum.photos/seed/event1/600/400',
    imageHint: 'city skyline'
  },
  {
    id: '2',
    title: 'New York: Tech Innovators Summit',
    chapter: 'New York',
    date: '2024-11-15',
    time: '09:00',
    timezone: 'EST',
    location: 'Javits Center, NYC',
    imageUrl: 'https://picsum.photos/seed/event2/600/400',
    imageHint: 'conference room'
  },
  {
    id: '3',
    title: 'Global Webinar: Scaling Your Business',
    chapter: 'Global',
    date: '2024-11-05',
    time: '14:00',
    timezone: 'UTC',
    location: 'Virtual / Zoom',
    imageUrl: 'https://picsum.photos/seed/event3/600/400',
    imageHint: 'laptop screen'
  },
    {
    id: '4',
    title: 'London: AI in Business Workshop',
    chapter: 'London',
    date: '2024-12-01',
    time: '10:00',
    timezone: 'GMT',
    location: 'Google for Startups Campus, London',
    imageUrl: 'https://picsum.photos/seed/event4/600/400',
    imageHint: 'robot arm'
  },
];

export const resources: Resource[] = [
    { id: '1', title: 'Pitch Deck Template', chapter: 'Global', category: 'Business Development', type: 'Document', url: '#' },
    { id: '2', title: 'Global Market Report Q3 2024', chapter: 'Global', category: 'Market Research', type: 'PDF', url: '#' },
    { id: '3', title: 'London Local Vendor List', chapter: 'London', category: 'Local Resources', type: 'PDF', url: '#' },
    { id: '4', title: 'NYC Funding Opportunities', chapter: 'New York', category: 'Funding', type: 'Link', url: '#' },
    { id: '5', title: 'Intro to Digital Marketing', chapter: 'Global', category: 'Marketing', type: 'Video', url: '#' },
    { id: '6', title: 'UK Business Registration Guide', chapter: 'London', category: 'Legal', type: 'Document', url: '#' },
];
