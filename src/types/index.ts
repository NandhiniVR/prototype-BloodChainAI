export type BloodGroup = 'O+' | 'O-' | 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-';

export type ComponentType = 'PRBC (Red Blood Cells)' | 'Whole Blood' | 'Platelets' | 'FFP (Fresh Frozen Plasma)' | 'Cryoprecipitate';

export type RiskLevel = 'SAFE' | 'WATCH' | 'WARNING' | 'HIGH' | 'CRITICAL';

export type UserRole = 'Blood Bank Admin' | 'Hospital Admin' | 'Regional Coordinator' | 'Emergency Response Lead';

export interface Facility {
  id: string;
  name: string;
  type: 'HOSPITAL' | 'BLOOD_BANK';
  category: string;
  address: string;
  lat: number;
  lng: number;
  contact: string;
  email: string;
  totalUnits: number;
  riskLevel: RiskLevel;
  criticalGroups: BloodGroup[];
  inventory: Record<BloodGroup, number>;
  dailyConsumptionAvg: number;
}

export interface InventoryItem {
  id: string;
  unitId: string;
  bloodGroup: BloodGroup;
  component: ComponentType;
  collectionDate: string;
  expiryDate: string;
  daysToExpiry: number;
  locationId: string;
  locationName: string;
  status: 'Available' | 'Reserved' | 'In-Transit' | 'Approaching Expiry' | 'Expired';
  fefoPriority: 'Urgent FEFO' | 'Standard FEFO' | 'Stable';
  volumeMl: number;
}

export interface BloodGroupOverview {
  bloodGroup: BloodGroup;
  available: number;
  threeDayDemand: number;
  risk: RiskLevel;
  trend: 'UP' | 'DOWN' | 'STABLE';
  shortageProbability: number;
  expectedDeficit: number;
}

export interface TransferRecommendation {
  id: string;
  sourceId: string;
  sourceName: string;
  targetId: string;
  targetName: string;
  bloodGroup: BloodGroup;
  component: ComponentType;
  quantity: number;
  distanceKm: number;
  estimatedTransitMin: number;
  aiScore: number;
  urgency: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  reason: string;
  factors: string[];
  explanation: {
    predictedDemand: number;
    currentStock: number;
    expectedDeficit: number;
    sourceSurplus: number;
    fefoUnitsCount: number;
    distance: number;
  };
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'IN_TRANSIT' | 'COMPLETED' | 'REJECTED';
  createdAt: string;
}

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  severity: 'CRITICAL' | 'WARNING' | 'ATTENTION' | 'RESOLVED';
  timestamp: string;
  location: string;
  bloodGroup?: BloodGroup;
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'ASSIGNED' | 'RESOLVED';
  assignedTo?: string;
  actionRequired?: string;
}

export interface DonorRecord {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  phone: string;
  lastDonationDate: string;
  eligibilityStatus: 'Eligible Now' | 'Eligible in 12 days' | 'Recent Donor';
  distanceKm: number;
  responseRatePercent: number;
  city: string;
}

export interface DonorCampaign {
  id: string;
  targetGroup: BloodGroup;
  reason: string;
  targetCount: number;
  status: 'Draft' | 'Active' | 'Completed';
  sentCount: number;
  responseCount: number;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
  type: 'TRANSFER' | 'INVENTORY' | 'ALERT' | 'SIMULATION' | 'CONFIG';
}

export interface SimulationScenario {
  id: string;
  name: string;
  icon: string;
  description: string;
  expectedPatients: number;
  durationHours: number;
  epicenter: string;
  affectedGroups: { group: BloodGroup; preRisk: number; postRisk: number; surgeUnits: number }[];
  recommendedActions: string[];
}
