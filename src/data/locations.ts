import { assetUrl } from '../lib/assetUrl';

export interface BranchLocation {
  id: string;
  city: string;
  state: string;
  contact: string;
  company: string;
  address: string;
  gst: string;
  images: string[];
  mapQuery: string;
}

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'loc-hyderabad',
    city: 'HYDERABAD',
    state: 'Telangana',
    contact: 'U PARDHASARADHI',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address:
      'S.NO.148/B, BACHUPALLY VILLAGE, PRAGATINAGAR, QUTBULLAPUR MANDAL, Ranga Reddy, Telangana, 500090',
    gst: '36AABCC8047P1Z6',
    images: [
      assetUrl('/images/branches/hyderabad-1.jpg'),
      assetUrl('/images/branches/hyderabad-2.jpg'),
      assetUrl('/images/branches/hyderabad-3.jpg'),
      assetUrl('/images/branches/hyderabad-4.jpg'),
      assetUrl('/images/branches/hyderabad-5.jpg'),
    ],
    mapQuery:
      'S.NO.148/B, BACHUPALLY VILLAGE, PRAGATINAGAR, QUTBULLAPUR MANDAL, Ranga Reddy, Telangana, 500090',
  },
  {
    id: 'loc-vijayawada',
    city: 'VIJAYAWADA',
    state: 'Andhra Pradesh',
    contact: 'CH M R R PRASAD',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address:
      'NO.48, 5TH CROSS, JAGANNADHA NAGAR 3RD LINE, ONETOWNE, Vijayawada, Krishna, Andhra Pradesh, 520001',
    gst: '37AABCC8047P1ZS',
    images: [
      assetUrl('/images/branches/vijayawada-1.jpeg'),
      assetUrl('/images/branches/vijayawada-2.jpeg'),
      assetUrl('/images/branches/vijayawada-3.jpeg'),
      assetUrl('/images/branches/vijayawada-4.jpeg'),
      assetUrl('/images/branches/vijayawada-5.jpeg'),
    ],
    mapQuery: 'NO.48, 5TH CROSS, JAGANNADHA NAGAR 3RD LINE, ONETOWNE, Vijayawada, Andhra Pradesh 520001',
  },
  {
    id: 'loc-tirupati',
    city: 'TIRUPATI',
    state: 'Andhra Pradesh',
    contact: 'M.VENKATA SUDHAKAR',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address:
      '5/172A, FIRST FLOOR, RAJIV GANDHI ROAD, AITPURA, Tirupathi, Chittoor, Andhra Pradesh, 517501',
    gst: '37AABCC8047P1ZS',
    images: [assetUrl('/images/branches/tirupati-1.jpeg')],
    mapQuery: '5/172A, RAJIV GANDHI ROAD, AITPURA, Tirupati, Andhra Pradesh 517501',
  },
  {
    id: 'loc-nellore',
    city: 'NELLORE',
    state: 'Andhra Pradesh',
    contact: 'K V V SREENIVASA RAO',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address:
      'NO.28-2-419, REGADI KOTHAPALEM POST, PAVAN INDUSTRIAL ESTATE, MUTHUKUR ROAD, Nellore, Nellore, Andhra Pradesh, 524344',
    gst: '37AABCC8047P1ZS',
    images: [assetUrl('/images/branches/nellore-1.jpeg')],
    mapQuery: 'PAVAN INDUSTRIAL ESTATE, MUTHUKUR ROAD, Nellore, Andhra Pradesh 524344',
  },
  {
    id: 'loc-visakhapatnam',
    city: 'VISAKHAPATNAM',
    state: 'Andhra Pradesh',
    contact: 'MANEPALLI NARAYANAMMA',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address:
      '49-21-12, NEAR DWARAMMA TEMPLE, SHANAMPUDI ROAD, GOLAGAM, Visakhapatnam, Visakhapatnam, Andhra Pradesh, 530027',
    gst: '37AABCC8047P1ZS',
    images: [assetUrl('/images/branches/visakhapatnam-1.jpg')],
    mapQuery: '49-21-12, NEAR DWARAMMA TEMPLE, Visakhapatnam, Andhra Pradesh 530027',
  },
  {
    id: 'loc-kurnool',
    city: 'KURNOOL',
    state: 'Andhra Pradesh',
    contact: 'B.VIJAY KUMAR',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address: 'BESIDE ROADWAYS MOTOR OFFICE, NANDYAL ROAD, Kurnool, Kurnool, Andhra Pradesh, 518002',
    gst: '37AABCC8047P1ZS',
    images: [assetUrl('/images/branches/kurnool-1.jpg')],
    mapQuery: 'NANDYAL ROAD, Kurnool, Andhra Pradesh 518002',
  },
  {
    id: 'loc-bengaluru',
    city: 'BENGALURU',
    state: 'Karnataka',
    contact: 'M.RAGHAVA RAO',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address:
      'Shop No.1, No.44, Journalists Colony, MTB Road, Kalasipalya, Bengaluru (Bangalore) Urban, Karnataka, 560002',
    gst: '29AABCC8047P1Z1',
    images: [
      assetUrl('/images/branches/bengaluru-1.jpeg'),
      assetUrl('/images/branches/bengaluru-2.jpeg'),
      assetUrl('/images/branches/bengaluru-3.jpeg'),
    ],
    mapQuery: 'No.44, Journalists Colony, MTB Road, Kalasipalya, Bengaluru, Karnataka 560002',
  },
  {
    id: 'loc-mangaluru',
    city: 'MANGALURU',
    state: 'Karnataka',
    contact: 'M.RAGHAVA RAO',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address:
      'L.V.S COMPLEX, MENANKALA ROAD, OPP. VIKAS COLLEGE, VALACHIL, Mangaluru, Dakshina Kannada, Karnataka, 574143',
    gst: '29AABCC8047P1Z1',
    images: [
      assetUrl('/images/branches/mangaluru-1.jpeg'),
      assetUrl('/images/branches/mangaluru-2.jpeg'),
      assetUrl('/images/branches/mangaluru-3.jpeg'),
      assetUrl('/images/branches/mangaluru-4.jpeg'),
    ],
    mapQuery: 'VALACHIL, OPP. VIKAS COLLEGE, Mangaluru, Karnataka 574143',
  },
  {
    id: 'loc-chennai',
    city: 'CHENNAI',
    state: 'Tamil Nadu',
    contact: 'B.VIJAY KUMAR',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address: 'NO.132, J GARDENS, G.N.T ROAD, PONNIAMMAN MEDU, Chennai, Tamil Nadu, 600110',
    gst: '33AABCC8047P1ZC',
    images: [assetUrl('/images/branches/chennai-1.jpg'), assetUrl('/images/branches/chennai-2.jpg')],
    mapQuery: 'NO.132, J GARDENS, G.N.T ROAD, PONNIAMMAN MEDU, Chennai, Tamil Nadu 600110',
  },
  {
    id: 'loc-kerala',
    city: 'KERALA',
    state: 'Kerala',
    contact: 'MR.C.S.BALA SUBRAMANYAM',
    company: 'CYBER AUTOMOBILES PVT LTD',
    address:
      '36/1074 A, 1074 A1, KANAYANNUR THALUK, EDAPPALLY, NORTH VILLAGE, SOCIETY PADY, Ernakulam, Kerala, 682041',
    gst: '32AABCC8047P1ZE',
    images: [assetUrl('/images/branches/kerala-1.jpg')],
    mapQuery: 'EDAPPALLY, SOCIETY PADY, Ernakulam, Kerala 682041',
  },
];

export const PRESENCE_STATES = [
  'All States',
  'Telangana',
  'Andhra Pradesh',
  'Karnataka',
  'Tamil Nadu',
  'Kerala',
] as const;
