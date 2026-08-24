import {
  Facility,
  BloodGroupOverview,
  InventoryItem,
  TransferRecommendation,
  AlertItem,
  DonorRecord,
  SimulationScenario,
  AuditLog,
  BloodGroup,
  ComponentType
} from '../types';


export const FACILITIES: Facility[] = [
  {
    id: 'fac-1',
    name: 'Trichy Government Hospital',
    type: 'HOSPITAL',
    category: 'Level 1 Trauma & Tertiary Referral',
    address: 'Collector Office Road, Cantonment, Tiruchirappalli',
    lat: 10.805,
    lng: 78.6856,
    contact: '+91 431 241 2341',
    email: 'admin.gh@trichyhealth.gov.in',
    totalUnits: 142,
    riskLevel: 'CRITICAL',
    criticalGroups: ['O-', 'AB-'],
    inventory: { 'O+': 28, 'O-': 4, 'A+': 32, 'A-': 8, 'B+': 35, 'B-': 6, 'AB+': 24, 'AB-': 5 },
    dailyConsumptionAvg: 38,
  },
  {
    id: 'fac-2',
    name: 'Kauvery Hospital Cantonment',
    type: 'HOSPITAL',
    category: 'Super Speciality & Cardiac Center',
    address: 'Alexandria Road, Cantonment, Trichy',
    lat: 10.812,
    lng: 78.6895,
    contact: '+91 431 400 0100',
    email: 'bloodbank@kauveryhospital.com',
    totalUnits: 210,
    riskLevel: 'WARNING',
    criticalGroups: ['O-', 'B-'],
    inventory: { 'O+': 54, 'O-': 6, 'A+': 48, 'A-': 12, 'B+': 44, 'B-': 8, 'AB+': 28, 'AB-': 10 },
    dailyConsumptionAvg: 32,
  },
  {
    id: 'fac-3',
    name: 'Apollo Speciality Hospital Trichy',
    type: 'HOSPITAL',
    category: 'Multi-Specialty & Critical Care',
    address: 'Chennai Bye-pass Road, Ariyamangalam, Trichy',
    lat: 10.828,
    lng: 78.718,
    contact: '+91 431 247 1111',
    email: 'apollo.trichy@apollohospitals.com',
    totalUnits: 185,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 45, 'O-': 12, 'A+': 40, 'A-': 14, 'B+': 38, 'B-': 11, 'AB+': 18, 'AB-': 7 },
    dailyConsumptionAvg: 26,
  },
  {
    id: 'fac-4',
    name: 'MGM Government Hospital (MGMGH)',
    type: 'HOSPITAL',
    category: 'Government Medical College Hospital',
    address: 'Puthur High Road, Puthur, Trichy',
    lat: 10.818,
    lng: 78.675,
    contact: '+91 431 277 0044',
    email: 'dean.mgmgh@tn.gov.in',
    totalUnits: 260,
    riskLevel: 'WARNING',
    criticalGroups: ['A-', 'AB-'],
    inventory: { 'O+': 62, 'O-': 9, 'A+': 55, 'A-': 7, 'B+': 68, 'B-': 14, 'AB+': 39, 'AB-': 6 },
    dailyConsumptionAvg: 45,
  },
  {
    id: 'fac-5',
    name: 'Harshamitra Super Speciality Oncology',
    type: 'HOSPITAL',
    category: 'Cancer Center & Surgical Unit',
    address: 'Nagamangalam, Trichy-Madurai Highway',
    lat: 10.745,
    lng: 78.634,
    contact: '+91 431 290 8888',
    email: 'care@harshamitra.org',
    totalUnits: 98,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 22, 'O-': 5, 'A+': 24, 'A-': 6, 'B+': 20, 'B-': 7, 'AB+': 10, 'AB-': 4 },
    dailyConsumptionAvg: 14,
  },
  {
    id: 'fac-6',
    name: 'Maruti Hospital',
    type: 'HOSPITAL',
    category: 'Trauma & Emergency Care',
    address: 'Tennur High Road, Trichy',
    lat: 10.824,
    lng: 78.688,
    contact: '+91 431 279 2400',
    email: 'info@marutihospital.org',
    totalUnits: 88,
    riskLevel: 'HIGH',
    criticalGroups: ['O+'],
    inventory: { 'O+': 12, 'O-': 4, 'A+': 20, 'A-': 5, 'B+': 24, 'B-': 5, 'AB+': 14, 'AB-': 4 },
    dailyConsumptionAvg: 18,
  },
  {
    id: 'fac-7',
    name: 'Frontline Hospital',
    type: 'HOSPITAL',
    category: 'General & Pediatric Surgery',
    address: 'Williams Road, Cantonment, Trichy',
    lat: 10.809,
    lng: 78.692,
    contact: '+91 431 241 5566',
    email: 'emergency@frontlinehospital.com',
    totalUnits: 72,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 18, 'O-': 3, 'A+': 16, 'A-': 5, 'B+': 15, 'B-': 4, 'AB+': 8, 'AB-': 3 },
    dailyConsumptionAvg: 11,
  },
  {
    id: 'fac-8',
    name: 'Sri Sivananda Hospital',
    type: 'HOSPITAL',
    category: 'Community & Maternity Hospital',
    address: 'Thillai Nagar Main Road, Trichy',
    lat: 10.829,
    lng: 78.681,
    contact: '+91 431 276 3450',
    email: 'blood@sivanandahospital.org',
    totalUnits: 65,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 15, 'O-': 3, 'A+': 14, 'A-': 4, 'B+': 16, 'B-': 4, 'AB+': 7, 'AB-': 2 },
    dailyConsumptionAvg: 9,
  },
  {
    id: 'fac-9',
    name: 'Rathna Global Hospital',
    type: 'HOSPITAL',
    category: 'Orthopedic & Joint Center',
    address: 'Salai Road, Thillai Nagar, Trichy',
    lat: 10.835,
    lng: 78.689,
    contact: '+91 431 274 1234',
    email: 'info@rathnaglobal.com',
    totalUnits: 58,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 14, 'O-': 2, 'A+': 12, 'A-': 3, 'B+': 15, 'B-': 3, 'AB+': 7, 'AB-': 2 },
    dailyConsumptionAvg: 8,
  },
  {
    id: 'fac-10',
    name: 'St. Joseph Eye & General Hospital',
    type: 'HOSPITAL',
    category: 'General & Microsurgical Hospital',
    address: 'Melapudur, Tiruchirappalli',
    lat: 10.814,
    lng: 78.698,
    contact: '+91 431 246 0890',
    email: 'admin@stjosephtrichy.org',
    totalUnits: 45,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 11, 'O-': 2, 'A+': 10, 'A-': 2, 'B+': 11, 'B-': 2, 'AB+': 5, 'AB-': 2 },
    dailyConsumptionAvg: 6,
  },

  // 5 BLOOD BANKS
  {
    id: 'fac-11',
    name: 'District Central Blood Bank',
    type: 'BLOOD_BANK',
    category: 'Regional Mother Blood Center',
    address: 'Near District Collectorate, Cantonment, Trichy',
    lat: 10.802,
    lng: 78.682,
    contact: '+91 431 241 8899',
    email: 'district.bloodbank@trichy.gov.in',
    totalUnits: 620,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 180, 'O-': 18, 'A+': 145, 'A-': 22, 'B+': 130, 'B-': 19, 'AB+': 82, 'AB-': 24 },
    dailyConsumptionAvg: 70,
  },
  {
    id: 'fac-12',
    name: 'Regional Blood Transfusion Centre (RBTC)',
    type: 'BLOOD_BANK',
    category: 'Apex Component Separation Center',
    address: 'K.A.P.V. Medical College Campus, Trichy',
    lat: 10.821,
    lng: 78.672,
    contact: '+91 431 278 4400',
    email: 'rbtc.trichy@tn.gov.in',
    totalUnits: 510,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 142, 'O-': 14, 'A+': 120, 'A-': 18, 'B+': 105, 'B-': 16, 'AB+': 70, 'AB-': 25 },
    dailyConsumptionAvg: 55,
  },
  {
    id: 'fac-13',
    name: 'Red Cross Blood Centre Trichy',
    type: 'BLOOD_BANK',
    category: 'Voluntary Blood Center',
    address: 'Court Road, Cantonment, Trichy',
    lat: 10.808,
    lng: 78.686,
    contact: '+91 431 241 4545',
    email: 'redcross.trichy@redcrossindia.org',
    totalUnits: 280,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 75, 'O-': 8, 'A+': 62, 'A-': 10, 'B+': 58, 'B-': 9, 'AB+': 42, 'AB-': 16 },
    dailyConsumptionAvg: 30,
  },
  {
    id: 'fac-14',
    name: 'Government Head Quarters Blood Bank',
    type: 'BLOOD_BANK',
    category: 'State Reserve Bank',
    address: 'MGMGH Annexe, Tiruchirappalli',
    lat: 10.819,
    lng: 78.678,
    contact: '+91 431 277 1122',
    email: 'hqbloodbank@health.tn.gov.in',
    totalUnits: 340,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 95, 'O-': 11, 'A+': 82, 'A-': 12, 'B+': 72, 'B-': 10, 'AB+': 48, 'AB-': 10 },
    dailyConsumptionAvg: 40,
  },
  {
    id: 'fac-15',
    name: 'Rotary Metro Blood Bank',
    type: 'BLOOD_BANK',
    category: 'Charitable Blood Component Unit',
    address: 'Thillai Nagar 11th Cross, Trichy',
    lat: 10.832,
    lng: 78.685,
    contact: '+91 431 276 9900',
    email: 'rotarymetroblood@gmail.com',
    totalUnits: 170,
    riskLevel: 'SAFE',
    criticalGroups: [],
    inventory: { 'O+': 45, 'O-': 5, 'A+': 38, 'A-': 7, 'B+': 36, 'B-': 6, 'AB+': 24, 'AB-': 9 },
    dailyConsumptionAvg: 20,
  }
];

export const BLOOD_GROUP_OVERVIEWS: BloodGroupOverview[] = [
  { bloodGroup: 'O+', available: 426, threeDayDemand: 510, risk: 'HIGH', trend: 'UP', shortageProbability: 71, expectedDeficit: 9 },
  { bloodGroup: 'O-', available: 52, threeDayDemand: 91, risk: 'CRITICAL', trend: 'UP', shortageProbability: 82, expectedDeficit: 12 },
  { bloodGroup: 'A+', available: 381, threeDayDemand: 350, risk: 'SAFE', trend: 'STABLE', shortageProbability: 18, expectedDeficit: 0 },
  { bloodGroup: 'A-', available: 64, threeDayDemand: 79, risk: 'WARNING', trend: 'UP', shortageProbability: 58, expectedDeficit: 5 },
  { bloodGroup: 'B+', available: 302, threeDayDemand: 280, risk: 'SAFE', trend: 'DOWN', shortageProbability: 12, expectedDeficit: 0 },
  { bloodGroup: 'B-', available: 51, threeDayDemand: 67, risk: 'WARNING', trend: 'UP', shortageProbability: 54, expectedDeficit: 4 },
  { bloodGroup: 'AB+', available: 145, threeDayDemand: 132, risk: 'SAFE', trend: 'STABLE', shortageProbability: 14, expectedDeficit: 0 },
  { bloodGroup: 'AB-', available: 22, threeDayDemand: 34, risk: 'CRITICAL', trend: 'UP', shortageProbability: 79, expectedDeficit: 6 }
];

export const INITIAL_RECOMMENDATIONS: TransferRecommendation[] = [
  {
    id: 'REC-2026-081',
    sourceId: 'fac-11',
    sourceName: 'District Central Blood Bank',
    targetId: 'fac-1',
    targetName: 'Trichy Government Hospital',
    bloodGroup: 'O+',
    component: 'PRBC (Red Blood Cells)',
    quantity: 7,
    distanceKm: 6.2,
    estimatedTransitMin: 18,
    aiScore: 94,
    urgency: 'CRITICAL',
    reason: 'Hospital demand is predicted to exceed available stock within 48 hours.',
    factors: [
      'Destination has insufficient predicted stock (11 available vs 19 needed)',
      'Source has safe surplus of 14 units above mandatory threshold',
      '3 units approaching expiry prioritized for rapid consumption',
      'Safety reserve maintained at source (threshold: 40 units)',
      'Optimal transit distance: 6.2 km (Green Corridor available)'
    ],
    explanation: {
      predictedDemand: 19,
      currentStock: 11,
      expectedDeficit: 8,
      sourceSurplus: 14,
      fefoUnitsCount: 3,
      distance: 6.2
    },
    status: 'PENDING_APPROVAL',
    createdAt: '23 Aug 2026, 08:30 AM'
  },
  {
    id: 'REC-2026-082',
    sourceId: 'fac-2',
    sourceName: 'Kauvery Hospital Cantonment',
    targetId: 'fac-4',
    targetName: 'MGM Government Hospital (MGMGH)',
    bloodGroup: 'A+',
    component: 'PRBC (Red Blood Cells)',
    quantity: 12,
    distanceKm: 4.8,
    estimatedTransitMin: 14,
    aiScore: 91,
    urgency: 'HIGH',
    reason: '12 A+ units at Kauvery Hospital may expire within 5 days; redistribute to high-intake trauma center.',
    factors: [
      'Units have 4.2 days mean shelf life remaining',
      'MGMGH has scheduled cardio-thoracic surgeries scheduled for tomorrow',
      'Prevents estimated wastage of 12 units (approx INR 18,000 value saved)',
      'Short transit time under 15 mins in standard cold-chain container'
    ],
    explanation: {
      predictedDemand: 26,
      currentStock: 14,
      expectedDeficit: 12,
      sourceSurplus: 15,
      fefoUnitsCount: 12,
      distance: 4.8
    },
    status: 'PENDING_APPROVAL',
    createdAt: '23 Aug 2026, 09:15 AM'
  },
  {
    id: 'REC-2026-083',
    sourceId: 'fac-12',
    sourceName: 'Regional Blood Transfusion Centre (RBTC)',
    targetId: 'fac-6',
    targetName: 'Maruti Hospital',
    bloodGroup: 'O-',
    component: 'Whole Blood',
    quantity: 4,
    distanceKm: 5.1,
    estimatedTransitMin: 15,
    aiScore: 88,
    urgency: 'CRITICAL',
    reason: 'Critical shortage warning at Maruti Hospital after emergency ICU influx.',
    factors: [
      'Maruti Hospital has only 4 units O- remaining with 2 trauma cases in triage',
      'RBTC holds 14 O- units with 4 incoming scheduled replacements',
      'Prevents surgical delay risk for impending orthopedic emergency'
    ],
    explanation: {
      predictedDemand: 8,
      currentStock: 4,
      expectedDeficit: 4,
      sourceSurplus: 6,
      fefoUnitsCount: 2,
      distance: 5.1
    },
    status: 'PENDING_APPROVAL',
    createdAt: '23 Aug 2026, 10:40 AM'
  }
];

// Generate 110 realistic inventory items with FEFO flags
export const generateMockInventory = (): InventoryItem[] => {
  const bloodGroups: BloodGroup[] = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
  const components: ComponentType[] = [
    'PRBC (Red Blood Cells)',
    'Whole Blood',
    'Platelets',
    'FFP (Fresh Frozen Plasma)',
    'Cryoprecipitate'
  ];

  const items: InventoryItem[] = [
    {
      id: 'inv-1',
      unitId: 'BC10234',
      bloodGroup: 'O+',
      component: 'PRBC (Red Blood Cells)',
      collectionDate: '18 Aug 2026',
      expiryDate: '25 Aug 2026',
      daysToExpiry: 2,
      locationId: 'fac-11',
      locationName: 'District Central Blood Bank',
      status: 'Approaching Expiry',
      fefoPriority: 'Urgent FEFO',
      volumeMl: 450
    },
    {
      id: 'inv-2',
      unitId: 'BC10235',
      bloodGroup: 'O-',
      component: 'Whole Blood',
      collectionDate: '10 Aug 2026',
      expiryDate: '24 Aug 2026',
      daysToExpiry: 1,
      locationId: 'fac-1',
      locationName: 'Trichy Government Hospital',
      status: 'Approaching Expiry',
      fefoPriority: 'Urgent FEFO',
      volumeMl: 450
    },
    {
      id: 'inv-3',
      unitId: 'BC10236',
      bloodGroup: 'A+',
      component: 'PRBC (Red Blood Cells)',
      collectionDate: '15 Aug 2026',
      expiryDate: '27 Aug 2026',
      daysToExpiry: 4,
      locationId: 'fac-2',
      locationName: 'Kauvery Hospital Cantonment',
      status: 'Approaching Expiry',
      fefoPriority: 'Urgent FEFO',
      volumeMl: 450
    },
    {
      id: 'inv-4',
      unitId: 'BC10237',
      bloodGroup: 'B+',
      component: 'Platelets',
      collectionDate: '20 Aug 2026',
      expiryDate: '25 Aug 2026',
      daysToExpiry: 2,
      locationId: 'fac-12',
      locationName: 'Regional Blood Transfusion Centre (RBTC)',
      status: 'Available',
      fefoPriority: 'Urgent FEFO',
      volumeMl: 300
    },
    {
      id: 'inv-5',
      unitId: 'BC10238',
      bloodGroup: 'AB-',
      component: 'PRBC (Red Blood Cells)',
      collectionDate: '12 Aug 2026',
      expiryDate: '26 Aug 2026',
      daysToExpiry: 3,
      locationId: 'fac-4',
      locationName: 'MGM Government Hospital (MGMGH)',
      status: 'Approaching Expiry',
      fefoPriority: 'Urgent FEFO',
      volumeMl: 450
    }
  ];

  // Seed remaining 105 items
  for (let i = 6; i <= 110; i++) {
    const bg = bloodGroups[i % bloodGroups.length];
    const comp = components[i % components.length];
    const fac = FACILITIES[i % FACILITIES.length];
    const daysExp = 2 + ((i * 7) % 38);
    const colDay = 1 + (i % 22);
    const expDay = 23 + (daysExp % 30);
    const expMonth = daysExp > 10 ? 'Sep' : 'Aug';

    let fefo: 'Urgent FEFO' | 'Standard FEFO' | 'Stable' = 'Stable';
    let status: 'Available' | 'Reserved' | 'In-Transit' | 'Approaching Expiry' | 'Expired' = 'Available';

    if (daysExp <= 3) {
      fefo = 'Urgent FEFO';
      status = 'Approaching Expiry';
    } else if (daysExp <= 7) {
      fefo = 'Standard FEFO';
      status = 'Available';
    } else if (i % 17 === 0) {
      status = 'Reserved';
    } else if (i % 29 === 0) {
      status = 'In-Transit';
    }

    items.push({
      id: `inv-${i}`,
      unitId: `BC${10230 + i}`,
      bloodGroup: bg,
      component: comp,
      collectionDate: `${colDay} Aug 2026`,
      expiryDate: `${expDay > 31 ? expDay - 30 : expDay} ${expMonth} 2026`,
      daysToExpiry: daysExp,
      locationId: fac.id,
      locationName: fac.name,
      status,
      fefoPriority: fefo,
      volumeMl: comp === 'Platelets' ? 300 : comp === 'FFP (Fresh Frozen Plasma)' ? 250 : 450
    });
  }

  return items;
};

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'alt-1',
    title: 'Critical O- Shortage Predicted',
    description: 'O− shortage predicted at Trichy Government Hospital in 2 days. Projected deficit: 12 units.',
    severity: 'CRITICAL',
    timestamp: '10 mins ago',
    location: 'Trichy Government Hospital',
    bloodGroup: 'O-',
    status: 'ACTIVE',
    actionRequired: 'Authorize 4 units transfer from RBTC and initiate emergency donor outreach.'
  },
  {
    id: 'alt-2',
    title: '18 A+ Units Approaching Expiry',
    description: '18 A+ units at Kauvery Hospital & MGMGH will cross 5-day shelf life threshold.',
    severity: 'WARNING',
    timestamp: '28 mins ago',
    location: 'Kauvery Hospital & MGMGH',
    bloodGroup: 'A+',
    status: 'ACTIVE',
    actionRequired: 'Prioritize FEFO dispatch for scheduled general surgeries.'
  },
  {
    id: 'alt-3',
    title: 'Hospital Inventory Sync Latency',
    description: 'Harshamitra Hospital blood refrigerator telemetry has not synced in 8 hours.',
    severity: 'ATTENTION',
    timestamp: '1 hour ago',
    location: 'Harshamitra Super Speciality Oncology',
    status: 'ACKNOWLEDGED',
    assignedTo: 'Dr. S. Karthik (Regional IT Officer)',
    actionRequired: 'Contact facility lab coordinator to perform manual reconciliation.'
  },
  {
    id: 'alt-4',
    title: 'Redistribution Batch Completed',
    description: '7 O+ units successfully transferred from District Blood Bank to Trichy GH with unbroken cold-chain.',
    severity: 'RESOLVED',
    timestamp: '2 hours ago',
    location: 'Trichy Government Hospital',
    bloodGroup: 'O+',
    status: 'RESOLVED',
    actionRequired: 'Inventory records automatically synchronized.'
  },
  {
    id: 'alt-5',
    title: 'AB- Critical Reserve Level',
    description: 'Regional inventory has fallen below 25 units safety buffer. 3 major cases awaiting bypass.',
    severity: 'CRITICAL',
    timestamp: '3 hours ago',
    location: 'Regional Transfusion Network',
    bloodGroup: 'AB-',
    status: 'ASSIGNED',
    assignedTo: 'Nurse Mary P. (Regional Dispatch)',
    actionRequired: 'Reserve 6 units from Rotary Blood Bank for emergency trauma theater.'
  }
];

export const DEMO_DONORS: DonorRecord[] = [
  { id: 'don-1', name: 'Karthik Subramanian', bloodGroup: 'O-', phone: '+91 98401 12389', lastDonationDate: '12 May 2026', eligibilityStatus: 'Eligible Now', distanceKm: 2.8, responseRatePercent: 88, city: 'Cantonment, Trichy' },
  { id: 'don-2', name: 'Priya Ramanathan', bloodGroup: 'O-', phone: '+91 97910 88231', lastDonationDate: '02 Apr 2026', eligibilityStatus: 'Eligible Now', distanceKm: 4.1, responseRatePercent: 92, city: 'Thillai Nagar, Trichy' },
  { id: 'don-3', name: 'Arun Prakash V.', bloodGroup: 'O+', phone: '+91 94432 99011', lastDonationDate: '20 Jun 2026', eligibilityStatus: 'Eligible Now', distanceKm: 1.9, responseRatePercent: 82, city: 'Puthur, Trichy' },
  { id: 'don-4', name: 'Deepa Natarajan', bloodGroup: 'AB-', phone: '+91 98845 33201', lastDonationDate: '18 Mar 2026', eligibilityStatus: 'Eligible Now', distanceKm: 3.5, responseRatePercent: 95, city: 'KK Nagar, Trichy' },
  { id: 'don-5', name: 'Vignesh Sundaram', bloodGroup: 'O-', phone: '+91 96001 44529', lastDonationDate: '14 Aug 2026', eligibilityStatus: 'Eligible in 12 days', distanceKm: 5.6, responseRatePercent: 78, city: 'Srirangam, Trichy' },
  { id: 'don-6', name: 'Ananya Balaji', bloodGroup: 'A-', phone: '+91 91760 77610', lastDonationDate: '10 Feb 2026', eligibilityStatus: 'Eligible Now', distanceKm: 3.1, responseRatePercent: 90, city: 'Woraiyur, Trichy' },
  { id: 'don-7', name: 'Mohammed Farhan', bloodGroup: 'B-', phone: '+91 98424 55102', lastDonationDate: '28 Jan 2026', eligibilityStatus: 'Eligible Now', distanceKm: 2.4, responseRatePercent: 85, city: 'Palakkarai, Trichy' },
  { id: 'don-8', name: 'Sanjay Krishnan', bloodGroup: 'O-', phone: '+91 94880 33418', lastDonationDate: '15 Apr 2026', eligibilityStatus: 'Eligible Now', distanceKm: 6.8, responseRatePercent: 86, city: 'TVS Tollgate, Trichy' }
];

export const SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: 'sc-1',
    name: 'Major Highway Accident',
    icon: 'CarCrash',
    description: 'Multiple vehicle pileup on NH-45 near Samayapuram Toll Plaza involving 2 passenger buses.',
    expectedPatients: 25,
    durationHours: 12,
    epicenter: 'Trichy Government Hospital & Kauvery Hospital',
    affectedGroups: [
      { group: 'O-', preRisk: 21, postRisk: 84, surgeUnits: 16 },
      { group: 'O+', preRisk: 18, postRisk: 78, surgeUnits: 24 },
      { group: 'A+', preRisk: 10, postRisk: 48, surgeUnits: 14 },
      { group: 'B+', preRisk: 8, postRisk: 38, surgeUnits: 10 }
    ],
    recommendedActions: [
      'Transfer 10 O+ units from District Central Blood Bank → Trichy GH (ETA: 16 min)',
      'Transfer 4 O- units from RBTC → Kauvery Hospital Cantonment (ETA: 12 min)',
      'Trigger instant SMS/WhatsApp beacon to 38 registered O- and O+ donors within 5 km',
      'Hold emergency reserve of 15 units at State Reserve Bank (fac-14)',
      'Convert 6 non-urgent elective orthopedic surgeries to standby queue'
    ]
  },
  {
    id: 'sc-2',
    name: 'Mass Casualty Event',
    icon: 'Building2',
    description: 'Industrial fire and structural collapse in Ariyamangalam Industrial Estate with extensive trauma.',
    expectedPatients: 45,
    durationHours: 24,
    epicenter: 'Apollo Speciality & MGMGH',
    affectedGroups: [
      { group: 'O-', preRisk: 21, postRisk: 96, surgeUnits: 32 },
      { group: 'O+', preRisk: 18, postRisk: 92, surgeUnits: 48 },
      { group: 'AB-', preRisk: 30, postRisk: 85, surgeUnits: 12 },
      { group: 'A-', preRisk: 22, postRisk: 74, surgeUnits: 18 }
    ],
    recommendedActions: [
      'Mobilize 22 O+ units from 3 regional blood banks via Green Transit Corridor',
      'Request mutual aid inter-district transfer of 10 O- units from Thanjavur RBTC',
      'Activate Level 3 Emergency Command Protocol across all 10 network hospitals',
      'Dispatch mobile donor blood bus to BHEL Township & REC/NIT Trichy campus',
      'Deploy rapid component thawers for 30 FFP and Cryoprecipitate units'
    ]
  },
  {
    id: 'sc-3',
    name: 'Festival Surge',
    icon: 'PartyPopper',
    description: 'Samayapuram Mariamman Chariot Festival with 400,000+ pilgrim convergence and high heatstroke/crowd injuries.',
    expectedPatients: 30,
    durationHours: 48,
    epicenter: 'Government Head Quarters & Trichy GH',
    affectedGroups: [
      { group: 'O+', preRisk: 18, postRisk: 64, surgeUnits: 20 },
      { group: 'B+', preRisk: 8, postRisk: 52, surgeUnits: 16 },
      { group: 'A+', preRisk: 10, postRisk: 44, surgeUnits: 12 },
      { group: 'O-', preRisk: 21, postRisk: 62, surgeUnits: 8 }
    ],
    recommendedActions: [
      'Pre-position 2 mobile blood storage units at Samayapuram Medical Camp',
      'Advance voluntary donation drives 48 hours prior to chariot procession',
      'Redistribute 15 units of Whole Blood and PRBC to northern corridor hospitals',
      'Schedule on-call donor standby teams for night shifts'
    ]
  },
  {
    id: 'sc-4',
    name: 'Disease Outbreak',
    icon: 'Bug',
    description: 'Seasonal Dengue Outbreak spike in Cauvery basin with severe thrombocytopenia & platelet depletion.',
    expectedPatients: 60,
    durationHours: 168,
    epicenter: 'MGMGH & Kauvery Cantonment',
    affectedGroups: [
      { group: 'O+', preRisk: 18, postRisk: 88, surgeUnits: 55 },
      { group: 'A+', preRisk: 10, postRisk: 76, surgeUnits: 42 },
      { group: 'B+', preRisk: 8, postRisk: 72, surgeUnits: 38 },
      { group: 'AB+', preRisk: 6, postRisk: 58, surgeUnits: 22 }
    ],
    recommendedActions: [
      'Continuous 24/7 Apheresis Single Donor Platelet (SDP) extraction rotation',
      'Redistribute Random Donor Platelets (RDP) every 24 hours to prevent 5-day expiry',
      'Priority donor calling list for repeat platelet donors',
      'Inter-bank cold storage coordination to maintain constant +20°C to +24°C agitator capacity'
    ]
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '23 Aug 2026, 11:15 AM',
    action: 'AI Transfer Approved',
    user: 'Dr. K. Swaminathan (Regional Coordinator)',
    details: 'Approved transfer REC-2026-081 (7 O+ units from District Central Blood Bank to Trichy GH).',
    type: 'TRANSFER'
  },
  {
    id: 'log-2',
    timestamp: '23 Aug 2026, 10:45 AM',
    action: 'Emergency Simulation Run',
    user: 'R. Ananthi (Emergency Lead)',
    details: 'Simulated NH-45 Highway Accident (25 patients, 12 hr duration). Generated 5 AI mitigation actions.',
    type: 'SIMULATION'
  },
  {
    id: 'log-3',
    timestamp: '23 Aug 2026, 09:30 AM',
    action: 'Alert Acknowledged',
    user: 'S. Selvaraj (Blood Bank Admin)',
    details: 'Acknowledged Warning: 18 A+ units approaching expiry at Kauvery Hospital.',
    type: 'ALERT'
  },
  {
    id: 'log-4',
    timestamp: '23 Aug 2026, 08:00 AM',
    action: 'Inventory Ingestion & FEFO Prioritization',
    user: 'System Autonomous Sync',
    details: 'Automated scan refreshed 2,846 units across 15 facilities; flagged 87 units for FEFO redistribution.',
    type: 'INVENTORY'
  }
];

// Historical and forecast trend data
export const FORECAST_DATA_O_POSITIVE = [
  { day: 'Day -6 (17 Aug)', historical: 38, forecast: null, upper: null, lower: null },
  { day: 'Day -5 (18 Aug)', historical: 41, forecast: null, upper: null, lower: null },
  { day: 'Day -4 (19 Aug)', historical: 39, forecast: null, upper: null, lower: null },
  { day: 'Day -3 (20 Aug)', historical: 44, forecast: null, upper: null, lower: null },
  { day: 'Day -2 (21 Aug)', historical: 45, forecast: null, upper: null, lower: null },
  { day: 'Day -1 (22 Aug)', historical: 43, forecast: null, upper: null, lower: null },
  { day: 'Today (23 Aug)', historical: 42, forecast: 42, upper: 44, lower: 40 },
  { day: 'Tomorrow (24 Aug)', historical: null, forecast: 47, upper: 50, lower: 44 },
  { day: 'Day 3 (25 Aug)', historical: null, forecast: 51, upper: 55, lower: 47 },
  { day: 'Day 4 (26 Aug)', historical: null, forecast: 56, upper: 61, lower: 51 },
  { day: 'Day 5 (27 Aug)', historical: null, forecast: 61, upper: 67, lower: 55 },
  { day: 'Day 6 (28 Aug)', historical: null, forecast: 64, upper: 71, lower: 58 },
  { day: 'Day 7 (29 Aug)', historical: null, forecast: 68, upper: 76, lower: 61 }
];

export const FORECAST_DATA_O_NEGATIVE = [
  { day: 'Day -6', historical: 7, forecast: null, upper: null, lower: null },
  { day: 'Day -5', historical: 8, forecast: null, upper: null, lower: null },
  { day: 'Day -4', historical: 6, forecast: null, upper: null, lower: null },
  { day: 'Day -3', historical: 9, forecast: null, upper: null, lower: null },
  { day: 'Day -2', historical: 8, forecast: null, upper: null, lower: null },
  { day: 'Day -1', historical: 9, forecast: null, upper: null, lower: null },
  { day: 'Today', historical: 9, forecast: 9, upper: 10, lower: 8 },
  { day: 'Tomorrow', historical: null, forecast: 11, upper: 13, lower: 9 },
  { day: 'Day 3', historical: null, forecast: 14, upper: 17, lower: 11 },
  { day: 'Day 4', historical: null, forecast: 16, upper: 19, lower: 13 },
  { day: 'Day 5', historical: null, forecast: 18, upper: 22, lower: 14 },
  { day: 'Day 6', historical: null, forecast: 21, upper: 25, lower: 17 },
  { day: 'Day 7', historical: null, forecast: 24, upper: 29, lower: 19 }
];

export const ANALYTICS_ACCURACY_DATA = [
  { month: 'Mar', accuracy: 84, preventedShortages: 21, wastageRate: 6.2 },
  { month: 'Apr', accuracy: 86, preventedShortages: 25, wastageRate: 5.4 },
  { month: 'May', accuracy: 89, preventedShortages: 28, wastageRate: 4.8 },
  { month: 'Jun', accuracy: 91, preventedShortages: 31, wastageRate: 3.9 },
  { month: 'Jul', accuracy: 92, preventedShortages: 33, wastageRate: 3.1 },
  { month: 'Aug', accuracy: 94, preventedShortages: 34, wastageRate: 2.3 }
];
