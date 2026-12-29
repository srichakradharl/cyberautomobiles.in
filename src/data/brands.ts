import { assetUrl } from '../lib/assetUrl';

export type BrandCategory = 'all' | 'two-wheeler' | 'four-wheeler' | 'oem-components';

export interface BrandPartner {
  name: string;
  displayName: string;
  logo: string;
  category: Exclude<BrandCategory, 'all'>;
  categoryLabel: string;
  featured?: boolean;
}

export const BRAND_CATEGORIES: { id: BrandCategory; label: string }[] = [
  { id: 'all', label: 'All Brands' },
  { id: 'two-wheeler', label: 'Two-Wheeler' },
  { id: 'four-wheeler', label: 'Four-Wheeler & CV' },
  { id: 'oem-components', label: 'Components & OEM' },
];

export const BRAND_PARTNERS: BrandPartner[] = [
  {
    name: 'Bajaj',
    displayName: 'Bajaj',
    logo: assetUrl('/images/brands/bajaj-logo.jpg'),
    category: 'two-wheeler',
    categoryLabel: 'Two-Wheeler',
    featured: true,
  },
  {
    name: 'CampAuto',
    displayName: 'CampAuto',
    logo: assetUrl('/images/brands/campauto-logo.jpeg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
    featured: true,
  },
  {
    name: 'Corteco',
    displayName: 'Corteco',
    logo: assetUrl('/images/brands/corteco-logo.jpeg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'Piaggio',
    displayName: 'Piaggio',
    logo: assetUrl('/images/brands/piaggio-logo.jpg'),
    category: 'two-wheeler',
    categoryLabel: 'Two-Wheeler',
  },
  {
    name: 'Minda',
    displayName: 'Minda',
    logo: assetUrl('/images/brands/minda-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'RoyalEnfield',
    displayName: 'Royal Enfield',
    logo: assetUrl('/images/brands/royal-enfield-logo.png'),
    category: 'two-wheeler',
    categoryLabel: 'Two-Wheeler',
    featured: true,
  },
  {
    name: 'YAMAHA',
    displayName: 'YAMAHA',
    logo: assetUrl('/images/brands/yamaha-logo.png'),
    category: 'two-wheeler',
    categoryLabel: 'Two-Wheeler',
    featured: true,
  },
  {
    name: 'TVS',
    displayName: 'TVS',
    logo: assetUrl('/images/brands/tvs-logo.jpg'),
    category: 'two-wheeler',
    categoryLabel: 'Two-Wheeler',
    featured: true,
  },
  {
    name: 'SKF',
    displayName: 'SKF',
    logo: assetUrl('/images/brands/skf-logo.png'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
    featured: true,
  },
  {
    name: 'D.I.DKBX',
    displayName: 'D.I.D KBX',
    logo: assetUrl('/images/brands/did-kbx-logo.png'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'TIINDIA',
    displayName: 'TI India',
    logo: assetUrl('/images/brands/tiindia-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'SANDHAR',
    displayName: 'SANDHAR',
    logo: assetUrl('/images/brands/sandhar-logo.jpeg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'GABRIEL',
    displayName: 'GABRIEL',
    logo: assetUrl('/images/brands/gabriel-logo.png'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'MAXXIS',
    displayName: 'MAXXIS',
    logo: assetUrl('/images/brands/maxxis-logo.png'),
    category: 'two-wheeler',
    categoryLabel: 'Two-Wheeler',
  },
  {
    name: 'PRICOL',
    displayName: 'PRICOL',
    logo: assetUrl('/images/brands/pricol-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'GOETZE',
    displayName: 'GOETZE',
    logo: assetUrl('/images/brands/goetze-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'EXEDY',
    displayName: 'EXEDY',
    logo: assetUrl('/images/brands/exedy-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'RICO',
    displayName: 'RICO',
    logo: assetUrl('/images/brands/rico-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'ALP',
    displayName: 'ALP',
    logo: assetUrl('/images/brands/alp-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'MACO',
    displayName: 'MACO',
    logo: assetUrl('/images/brands/maco-logo.jpeg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'SAI',
    displayName: 'SAI',
    logo: assetUrl('/images/brands/sai-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'BANDO',
    displayName: 'BANDO',
    logo: assetUrl('/images/brands/bando-logo.jpeg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'CHAMPION',
    displayName: 'CHAMPION',
    logo: assetUrl('/images/brands/champion-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'TEXSPN',
    displayName: 'TEXSPN',
    logo: assetUrl('/images/brands/texspin-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'TALBROS',
    displayName: 'TALBROS',
    logo: assetUrl('/images/brands/talbros-logo.jpg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'TATA',
    displayName: 'TATA',
    logo: assetUrl('/images/brands/tata-logo.png'),
    category: 'four-wheeler',
    categoryLabel: 'Four-Wheeler & CV',
    featured: true,
  },
  {
    name: 'ASHOKLEYLAND',
    displayName: 'Ashok Leyland',
    logo: assetUrl('/images/brands/ashokleyland-logo.jpg'),
    category: 'four-wheeler',
    categoryLabel: 'Four-Wheeler & CV',
    featured: true,
  },
  {
    name: 'TOYOTA',
    displayName: 'TOYOTA',
    logo: assetUrl('/images/brands/toyota-logo.png'),
    category: 'four-wheeler',
    categoryLabel: 'Four-Wheeler & CV',
    featured: true,
  },
  {
    name: '3PL',
    displayName: '3PL',
    logo: assetUrl('/images/brands/3pl-logo.jpeg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'INL',
    displayName: 'INL',
    logo: assetUrl('/images/brands/inl-logo.png'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
  {
    name: 'EVL',
    displayName: 'EVL',
    logo: assetUrl('/images/brands/evl-logo.jpeg'),
    category: 'oem-components',
    categoryLabel: 'Components & OEM',
  },
];

export const PRODUCT_SEGMENTS = [
  {
    id: 'two-wheeler' as const,
    title: 'Two-Wheeler Parts',
    description:
      'Discover a complete range of genuine spare parts for motorcycles and scooters from leading brands like Bajaj, TVS, Royal Enfield, Yamaha, and many trusted brands. Each component is sourced for performance, reliability, and long-lasting quality.',
  },
  {
    id: 'four-wheeler' as const,
    title: 'Four-Wheeler Parts',
    description:
      'Explore our extensive selection of authentic automobile components for cars and commercial vehicles from trusted names such as TATA, Ashok Leyland, Toyota Eicher and many trusted brands delivering durability and dependability on every road.',
  },
];
