export const MEDIA_ASSETS = {
  heroEstate: '/src/assets/images/hero_nairobi_apartments_1798568093256.jpg',
  oldWayLedger: '/src/assets/images/old_way_ledger_1798568093908.jpg',
  bomaYanguCommunity: '/src/assets/images/boma_yangu_community_1798568095595.jpg',
  eldoretFlats: '/src/assets/images/eldoret_flats_exterior_1798568093804.jpg',
  maintenanceTap: '/src/assets/images/maintenance_tap_photo_1798568093833.jpg',
} as const;

export interface ChargeLine {
  id: 'rent' | 'water' | 'garbage' | 'security';
  label: string;
  amountDue: number;
  amountPaid: number;
}

export interface TenantUnit {
  id: string;
  unitCode: string;
  tenantName: string;
  phone: string;
  charges: ChargeLine[];
  lastPaidAt?: string;
  lastReminderAt?: string;
  readAnnouncementIds: string[];
}

export interface ReceiptRecord {
  id: string;
  mpesaCode: string;
  unitCode: string;
  tenantName: string;
  period: string;
  paidAt: string;
  items: { label: string; amount: number }[];
  convenienceFee: number;
  totalCharged: number;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  postedAt: string;
  postedBy: string;
  readCount: number;
  totalUnits: number;
}

export type MaintenanceStatus = 'Reported' | 'In Progress' | 'Fixed';

export interface MaintenanceTicket {
  id: string;
  unitCode: string;
  tenantName: string;
  title: string;
  description: string;
  category: 'Plumbing' | 'Electrical' | 'Gate & Security' | 'Structural';
  reportedAt: string;
  status: MaintenanceStatus;
  photoUrl?: string;
}

export const INITIAL_ESTATE = {
  name: 'Kiptoo Flats',
  location: 'Eldoret, Uasin Gishu County',
  paybill: '522533',
  accountPrefix: 'KIPTOO',
  period: 'December 2026',
  totalUnits: 15,
};

export const INITIAL_UNITS: TenantUnit[] = [
  {
    id: 'u-a1',
    unitCode: 'A1',
    tenantName: 'Faith Chebet',
    phone: '0722 418 903',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 4500 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 0 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 0 },
    ],
    lastPaidAt: '05 Dec 2026, 14:22',
    readAnnouncementIds: ['ann-2'],
  },
  {
    id: 'u-a2',
    unitCode: 'A2',
    tenantName: 'Brian Mutua',
    phone: '0712 883 104',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '02 Dec 2026, 09:11',
    readAnnouncementIds: ['ann-1', 'ann-2'],
  },
  {
    id: 'u-a3',
    unitCode: 'A3',
    tenantName: 'Mercy Wanjiku',
    phone: '0705 391 642',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 0 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 0 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 0 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 0 },
    ],
    readAnnouncementIds: ['ann-1'],
  },
  {
    id: 'u-b1',
    unitCode: 'B1',
    tenantName: 'Daniel Kipchumba',
    phone: '0798 201 447',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '03 Dec 2026, 17:45',
    readAnnouncementIds: ['ann-1', 'ann-2'],
  },
  {
    id: 'u-b2',
    unitCode: 'B2',
    tenantName: 'Amina Hassan',
    phone: '0729 514 820',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 0 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 0 },
    ],
    lastPaidAt: '04 Dec 2026, 11:08',
    readAnnouncementIds: ['ann-2'],
  },
  {
    id: 'u-b3',
    unitCode: 'B3',
    tenantName: 'Kevin Ochieng',
    phone: '0741 667 239',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 0 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 0 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 0 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 0 },
    ],
    readAnnouncementIds: [],
  },
  {
    id: 'u-c1',
    unitCode: 'C1',
    tenantName: 'Grace Nyambura',
    phone: '0718 902 511',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '01 Dec 2026, 19:03',
    readAnnouncementIds: ['ann-1', 'ann-2'],
  },
  {
    id: 'u-c2',
    unitCode: 'C2',
    tenantName: 'Samuel Korir',
    phone: '0720 774 318',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '03 Dec 2026, 08:30',
    readAnnouncementIds: ['ann-1', 'ann-2'],
  },
  {
    id: 'u-c3',
    unitCode: 'C3',
    tenantName: 'Esther Moraa',
    phone: '0790 123 876',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 4000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '06 Dec 2026, 12:15',
    readAnnouncementIds: ['ann-1'],
  },
  {
    id: 'u-d1',
    unitCode: 'D1',
    tenantName: 'Peter Kamau',
    phone: '0724 319 440',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '02 Dec 2026, 16:51',
    readAnnouncementIds: ['ann-1', 'ann-2'],
  },
  {
    id: 'u-d2',
    unitCode: 'D2',
    tenantName: 'Sharon Jepchirchir',
    phone: '0701 554 902',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '04 Dec 2026, 10:04',
    readAnnouncementIds: ['ann-1', 'ann-2'],
  },
  {
    id: 'u-d3',
    unitCode: 'D3',
    tenantName: 'David Otieno',
    phone: '0721 638 205',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 0 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 0 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 0 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 0 },
    ],
    readAnnouncementIds: [],
  },
  {
    id: 'u-e1',
    unitCode: 'E1',
    tenantName: 'Lucy Mwangi',
    phone: '0715 449 710',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '01 Dec 2026, 13:47',
    readAnnouncementIds: ['ann-1', 'ann-2'],
  },
  {
    id: 'u-e2',
    unitCode: 'E2',
    tenantName: 'Joseph Rotich',
    phone: '0728 991 364',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '04 Dec 2026, 07:29',
    readAnnouncementIds: ['ann-1', 'ann-2'],
  },
  {
    id: 'u-e3',
    unitCode: 'E3',
    tenantName: 'Beatrice Akinyi',
    phone: '0707 812 590',
    charges: [
      { id: 'rent', label: 'Base Rent', amountDue: 8000, amountPaid: 8000 },
      { id: 'water', label: 'Water Supply', amountDue: 500, amountPaid: 500 },
      { id: 'garbage', label: 'Garbage Collection', amountDue: 200, amountPaid: 200 },
      { id: 'security', label: 'Estate Security', amountDue: 300, amountPaid: 300 },
    ],
    lastPaidAt: '02 Dec 2026, 20:14',
    readAnnouncementIds: ['ann-2'],
  },
];

export const INITIAL_RECEIPTS: ReceiptRecord[] = [
  {
    id: 'rcp-dec-01',
    mpesaCode: 'TLD89K2M1P',
    unitCode: 'A1',
    tenantName: 'Faith Chebet',
    period: 'December 2026 (Partial)',
    paidAt: '05 Dec 2026, 14:22',
    items: [
      { label: 'Base Rent (Partial)', amount: 4500 },
      { label: 'Water Supply', amount: 500 },
    ],
    convenienceFee: 30,
    totalCharged: 5030,
  },
  {
    id: 'rcp-nov-01',
    mpesaCode: 'TKF41P8N7Q',
    unitCode: 'A1',
    tenantName: 'Faith Chebet',
    period: 'November 2026 (Settled)',
    paidAt: '03 Nov 2026, 10:15',
    items: [
      { label: 'Base Rent', amount: 8000 },
      { label: 'Water Supply', amount: 500 },
      { label: 'Garbage Collection', amount: 200 },
      { label: 'Estate Security', amount: 300 },
    ],
    convenienceFee: 30,
    totalCharged: 9030,
  },
];

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'ELDOWAS Tank Cleaning — Saturday 08:00 to 12:00',
    body: 'Overhead storage tanks for Blocks A to E will be flushed this Saturday morning. Please store drinking water Friday evening. Normal pressure resumes by noon.',
    postedAt: '27 Dec 2026, 09:40',
    postedBy: 'Estate Management',
    readCount: 11,
    totalUnits: 15,
  },
  {
    id: 'ann-2',
    title: 'Garbage Collection Moved to Tuesdays & Fridays',
    body: 'Our county-licensed collector now arrives at 06:30 AM every Tuesday and Friday. Please leave sealed bags inside the rear collection bay before 06:15 AM.',
    postedAt: '19 Dec 2026, 16:05',
    postedBy: 'Estate Management',
    readCount: 13,
    totalUnits: 15,
  },
];

export const INITIAL_TICKETS: MaintenanceTicket[] = [
  {
    id: 'mnt-101',
    unitCode: 'A1',
    tenantName: 'Faith Chebet',
    title: 'Water not reaching A1 kitchen tap',
    description: 'Pressure dropped to a thin trickle since Monday evening. Neighbouring unit B1 has full pressure. Attached photo taken at 07:30 AM.',
    category: 'Plumbing',
    reportedAt: '28 Dec 2026, 07:38',
    status: 'In Progress',
    photoUrl: MEDIA_ASSETS.maintenanceTap,
  },
  {
    id: 'mnt-102',
    unitCode: 'C2',
    tenantName: 'Samuel Korir',
    title: 'Security floodlight flickering near main gate',
    description: 'The north wall floodlight switches off every 10 minutes after 20:00.',
    category: 'Gate & Security',
    reportedAt: '26 Dec 2026, 20:42',
    status: 'Reported',
  },
];

export const KENYA_HOUSING_STATS = [
  {
    figure: '72.3%',
    label: 'Urban households paying rent',
    context: 'Rural renting is only 8.9%',
    source: 'KNBS Kenya Housing Survey',
  },
  {
    figure: '4.64M',
    label: 'Households living as tenants',
    context: '88.8% in Nairobi pay rent',
    source: 'KNBS National Census Data',
  },
  {
    figure: '2.0M',
    label: 'National housing deficit (units)',
    context: '200k needed vs. ~50k built yearly',
    source: 'World Bank / State Dept. for Housing',
  },
  {
    figure: '90%+',
    label: 'Urban rent paid via M-Pesa',
    context: '47.2% agent software adoption',
    source: 'KNBS & Rental Sector Reports',
  },
];

export const BOMA_YANGU_MILESTONES = [
  {
    figure: '1.37M+',
    label: 'Citizens registered on Boma Yangu',
    note: 'Growing demand for post-allocation systems',
  },
  {
    figure: 'KSh 5.2B+',
    label: 'Cumulative homeownership savings',
    note: 'Deposited through the national portal',
  },
  {
    figure: '18,000+',
    label: 'Housing units already allocated',
    note: 'Including Mukuru, Eldoret Pioneer & Machakos',
  },
  {
    figure: '280,000+',
    label: 'Units in active construction pipeline',
    note: 'Rolling out across all 47 counties',
  },
];

export function formatKES(amount: number): string {
  return `KES ${amount.toLocaleString('en-KE')}`;
}

export function getUnitTotals(unit: TenantUnit) {
  const totalDue = unit.charges.reduce((sum, c) => sum + c.amountDue, 0);
  const totalPaid = unit.charges.reduce((sum, c) => sum + c.amountPaid, 0);
  const balance = Math.max(0, totalDue - totalPaid);
  let status: 'Paid' | 'Partial' | 'Unpaid' = 'Unpaid';
  if (balance === 0 && totalDue > 0) status = 'Paid';
  else if (totalPaid > 0) status = 'Partial';
  return { totalDue, totalPaid, balance, status };
}
