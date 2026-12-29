import { assetUrl } from '../lib/assetUrl';

export const COMPANY = {
  name: 'Cyber Automobiles',
  legalName: 'CYBER AUTOMOBILES PVT LTD',
  website: 'www.cyberautomobiles.in',
  websiteUrl: 'https://www.cyberautomobiles.in',
  email: 'info@cyberautomobiles.in',
  phoneDisplay: 'Available on request',
  logo: assetUrl('/images/logo/cyber-logo.jpeg'),
  tagline: 'Leading distributor of automobile spare parts across South India for over 30 years.',
  copyright: '© 2026 Cyber Automobiles. All rights reserved.',
  locationSummary: '10 locations across South India',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Strengths', to: '/strengths' },
  { label: 'Products', to: '/products' },
  { label: 'Presence', to: '/presence' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
] as const;

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Strengths', to: '/strengths' },
  { label: 'Products', to: '/products' },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: 'Presence', to: '/presence' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
] as const;

export const HOME_STATS = [
  { value: '30+', label: 'Years of Excellence', detail: 'Trusted since 1989' },
  { value: '6,000+', label: 'Active Dealers', detail: 'Across 5 South Indian states' },
  { value: '10', label: 'Locations', detail: 'Strategic distribution hubs' },
  { value: '3 Lakh+', label: 'Sq.ft Warehouse Space', detail: 'Modern inventory centers' },
] as const;

export const HOME_PILLARS = [
  {
    title: 'Our Strengths',
    description:
      'Professional management, instant service, robust logistics, and a strong marketing team',
    to: '/strengths',
    eyebrow: 'Operational Edge',
  },
  {
    title: 'Premium Products',
    description:
      'Authorized distributor for top brands like Bajaj, TVS, Royal Enfield, Yamaha, and more',
    to: '/products',
    eyebrow: '31 Brand Partners',
  },
  {
    title: 'Pan South India',
    description:
      'Strategic presence across Telangana, AP, Karnataka, Tamil Nadu, and Kerala',
    to: '/presence',
    eyebrow: 'Regional Network',
  },
] as const;
