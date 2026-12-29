export type StrengthIconName =
  | 'Briefcase'
  | 'Headphones'
  | 'Truck'
  | 'Network'
  | 'Megaphone'
  | 'Users';

export interface StrengthItem {
  title: string;
  metric: string;
  icon: StrengthIconName;
  description: string;
}

export const STRENGTHS: StrengthItem[] = [
  {
    title: 'Management',
    metric: '30+ Yrs Leadership',
    icon: 'Briefcase',
    description:
      'With over three decades of experience, Cyber Automobiles blends professionalism with innovation. Our leadership team drives the business forward using smart technology and clear vision — making every process seamless from order to delivery.',
  },
  {
    title: 'Service',
    metric: '24-Hour Dispatch',
    icon: 'Headphones',
    description:
      "We don't believe in waiting. Every dealer order is processed and delivered within 24 hours: Quick, Reliable, and Hassle-Free. Got a warranty or product concern? It's fixed right away. Because when our dealers succeed, so do we.",
  },
  {
    title: 'Logistics',
    metric: '20-Vehicle Fleet',
    icon: 'Truck',
    description:
      "Our in-house fleet of 20 vehicles keeps us ahead of the clock. Whether it's across town or across states, we make sure your products reach you faster and fresher.",
  },
  {
    title: 'Network',
    metric: '6,000+ Dealers',
    icon: 'Network',
    description:
      'Over 6,000 active dealers across South India trust Cyber Automobiles. With our strong connections and proven reach, any product that enters our network travels across the entire region, making us the go-to partner for manufacturers aiming for market dominance.',
  },
  {
    title: 'Marketing',
    metric: '60 Representatives',
    icon: 'Megaphone',
    description:
      'Our 60-member marketing team knows the roads, the markets, and the people. Energetic and experienced, they bring products closer to customers and opportunities closer to brands. Regular training keeps them sharp and driven to outperform expectations.',
  },
  {
    title: 'Work Force',
    metric: '400+ Professionals',
    icon: 'Users',
    description:
      "Behind every success is our team of 400+ dedicated professionals, managers, product experts, operators, pickers, and packers; all working together with pride and precision. At Cyber, teamwork isn't just a value, it's our advantage.",
  },
];
