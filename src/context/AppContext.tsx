import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Facility,
  InventoryItem,
  TransferRecommendation,
  AlertItem,
  DonorRecord,
  DonorCampaign,
  AuditLog,
  SimulationScenario,
  UserRole,
  BloodGroup
} from '../types';
import {
  FACILITIES,
  generateMockInventory,
  INITIAL_RECOMMENDATIONS,
  INITIAL_ALERTS,
  DEMO_DONORS,
  SIMULATION_SCENARIOS,
  INITIAL_AUDIT_LOGS
} from '../data/mockData';

interface ToastState {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  isLoggedIn: boolean;
  userRole: UserRole;
  userEmail: string;
  userName: string;
  activeTab: string;
  selectedRegion: string;
  facilities: Facility[];
  inventory: InventoryItem[];
  recommendations: TransferRecommendation[];
  alerts: AlertItem[];
  donors: DonorRecord[];
  campaigns: DonorCampaign[];
  auditLogs: AuditLog[];
  activeSimulation: SimulationScenario | null;
  simulationResults: {
    beforeRisks: Record<BloodGroup, number>;
    afterRisks: Record<BloodGroup, number>;
    deficitIncrease: number;
    actions: string[];
    isExecuted: boolean;
  } | null;
  isSimulating: boolean;
  explanationModal: { isOpen: boolean; recommendation: TransferRecommendation | null };
  workflowModalOpen: boolean;
  toasts: ToastState[];
  
  // Handlers
  login: (email: string, role: UserRole) => void;
  loginDemo: (role?: UserRole) => void;
  logout: () => void;
  setActiveTab: (tab: string) => void;
  setSelectedRegion: (region: string) => void;
  approveRecommendation: (id: string) => void;
  rejectRecommendation: (id: string, reason?: string) => void;
  modifyRecommendation: (id: string, quantity: number) => void;
  addInventoryItem: (item: Omit<InventoryItem, 'id' | 'unitId'>) => void;
  updateInventoryStatus: (id: string, status: InventoryItem['status']) => void;
  markExpired: (id: string) => void;
  runSimulation: (scenarioId: string, customPatients?: number, customHours?: number) => void;
  resetSimulation: () => void;
  createDonorCampaign: (group: BloodGroup, targetCount: number, reason: string) => void;
  sendDonorNotification: (campaignId: string) => void;
  acknowledgeAlert: (id: string) => void;
  assignAlert: (id: string, assignedTo: string) => void;
  resolveAlert: (id: string) => void;
  openExplanation: (recommendation: TransferRecommendation) => void;
  closeExplanation: () => void;
  setWorkflowModalOpen: (open: boolean) => void;
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Default true for instant demo exploration
  const [userRole, setUserRole] = useState<UserRole>('Regional Coordinator');
  const [userEmail, setUserEmail] = useState<string>('coordinator.trichy@bloodchain.ai');
  const [userName, setUserName] = useState<string>('Dr. K. Swaminathan');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedRegion, setSelectedRegion] = useState<string>('Trichy Region');
  
  const [facilities, setFacilities] = useState<Facility[]>(FACILITIES);
  const [inventory, setInventory] = useState<InventoryItem[]>(() => generateMockInventory());
  const [recommendations, setRecommendations] = useState<TransferRecommendation[]>(INITIAL_RECOMMENDATIONS);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [donors, setDonors] = useState<DonorRecord[]>(DEMO_DONORS);
  const [campaigns, setCampaigns] = useState<DonorCampaign[]>([
    {
      id: 'cmp-1',
      targetGroup: 'O-',
      reason: 'Predicted 48h emergency shortage in regional trauma tier',
      targetCount: 50,
      status: 'Active',
      sentCount: 38,
      responseCount: 16,
      createdAt: '23 Aug 2026, 09:00 AM'
    }
  ]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [activeSimulation, setActiveSimulation] = useState<SimulationScenario | null>(null);
  const [simulationResults, setSimulationResults] = useState<AppContextType['simulationResults']>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  
  const [explanationModal, setExplanationModal] = useState<{ isOpen: boolean; recommendation: TransferRecommendation | null }>({
    isOpen: false,
    recommendation: null
  });
  const [workflowModalOpen, setWorkflowModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastState[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const login = (email: string, role: UserRole) => {
    setUserEmail(email);
    setUserRole(role);
    setUserName(
      role === 'Blood Bank Admin' ? 'S. Selvaraj (Blood Bank Lead)' :
      role === 'Hospital Admin' ? 'Dr. Meenakshi Sundaram (MGMGH Dean)' :
      role === 'Emergency Response Lead' ? 'Capt. R. Ananthi (108 Trauma Command)' :
      'Dr. K. Swaminathan (Regional Coordinator)'
    );
    setIsLoggedIn(true);
    showToast(`Welcome back! Authenticated as ${role}`, 'success');
  };

  const loginDemo = (role: UserRole = 'Regional Coordinator') => {
    login('demo.officer@bloodchain.ai', role);
  };

  const logout = () => {
    setIsLoggedIn(false);
    showToast('Logged out of BloodChain AI command center', 'info');
  };

  const addAuditLog = (action: string, details: string, type: AuditLog['type']) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: '23 Aug 2026, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      action,
      user: `${userName} (${userRole})`,
      details,
      type
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const approveRecommendation = (id: string) => {
    const rec = recommendations.find(r => r.id === id);
    if (!rec) return;

    // Trigger visual confetti
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 }
      });
    } catch {
      // ignore
    }

    setRecommendations(prev =>
      prev.map(r => (r.id === id ? { ...r, status: 'APPROVED' } : r))
    );

    // Update facility inventories
    setFacilities(prev =>
      prev.map(f => {
        if (f.id === rec.sourceId) {
          const current = f.inventory[rec.bloodGroup] || 0;
          return {
            ...f,
            totalUnits: Math.max(0, f.totalUnits - rec.quantity),
            inventory: { ...f.inventory, [rec.bloodGroup]: Math.max(0, current - rec.quantity) }
          };
        }
        if (f.id === rec.targetId) {
          const current = f.inventory[rec.bloodGroup] || 0;
          return {
            ...f,
            totalUnits: f.totalUnits + rec.quantity,
            inventory: { ...f.inventory, [rec.bloodGroup]: current + rec.quantity }
          };
        }
        return f;
      })
    );

    // Add alert
    const newAlert: AlertItem = {
      id: `alt-${Date.now()}`,
      title: `Transfer Dispatched: ${rec.quantity} units ${rec.bloodGroup}`,
      description: `Dispatched from ${rec.sourceName} to ${rec.targetName} with active cold-chain tracking.`,
      severity: 'RESOLVED',
      timestamp: 'Just now',
      location: rec.targetName,
      bloodGroup: rec.bloodGroup,
      status: 'RESOLVED',
      actionRequired: 'Automated temperature and RFID logging in transit.'
    };
    setAlerts(prev => [newAlert, ...prev]);

    addAuditLog(
      'AI Transfer Approved',
      `Authorized ${rec.quantity} units of ${rec.bloodGroup} from ${rec.sourceName} -> ${rec.targetName}. Transit ETA: ${rec.estimatedTransitMin}m.`,
      'TRANSFER'
    );

    showToast(`✓ Approved Transfer: ${rec.quantity} units ${rec.bloodGroup} to ${rec.targetName}!`, 'success');
  };

  const rejectRecommendation = (id: string, reason: string = 'User rejected recommendation') => {
    const rec = recommendations.find(r => r.id === id);
    setRecommendations(prev =>
      prev.map(r => (r.id === id ? { ...r, status: 'REJECTED' } : r))
    );
    if (rec) {
      addAuditLog('AI Transfer Rejected', `Rejected transfer ${rec.id}: ${reason}`, 'TRANSFER');
      showToast(`Transfer ${rec.id} rejected. AI model updated.`, 'warning');
    }
  };

  const modifyRecommendation = (id: string, quantity: number) => {
    setRecommendations(prev =>
      prev.map(r => (r.id === id ? { ...r, quantity } : r))
    );
    showToast(`Transfer quantity modified to ${quantity} units.`, 'info');
  };

  const addInventoryItem = (item: Omit<InventoryItem, 'id' | 'unitId'>) => {
    const unitId = `BC${Math.floor(10000 + Math.random() * 90000)}`;
    const newItem: InventoryItem = {
      ...item,
      id: `inv-${Date.now()}`,
      unitId
    };
    setInventory(prev => [newItem, ...prev]);
    
    // Update facility inventory
    setFacilities(prev =>
      prev.map(f => {
        if (f.id === item.locationId) {
          const current = f.inventory[item.bloodGroup] || 0;
          return {
            ...f,
            totalUnits: f.totalUnits + 1,
            inventory: { ...f.inventory, [item.bloodGroup]: current + 1 }
          };
        }
        return f;
      })
    );

    addAuditLog('New Unit Registered', `Registered unit ${unitId} (${item.bloodGroup} ${item.component}) at ${item.locationName}`, 'INVENTORY');
    showToast(`Unit ${unitId} (${item.bloodGroup}) registered into inventory!`, 'success');
  };

  const updateInventoryStatus = (id: string, status: InventoryItem['status']) => {
    setInventory(prev =>
      prev.map(item => (item.id === id ? { ...item, status } : item))
    );
    showToast(`Inventory unit updated to status: ${status}`, 'info');
  };

  const markExpired = (id: string) => {
    const item = inventory.find(i => i.id === id);
    setInventory(prev =>
      prev.map(i => (i.id === id ? { ...i, status: 'Expired', fefoPriority: 'Standard FEFO' } : i))
    );
    if (item) {
      addAuditLog('Unit Marked Expired', `Unit ${item.unitId} (${item.bloodGroup}) marked expired and moved to bio-hazard quarantine.`, 'INVENTORY');
      showToast(`Unit ${item.unitId} quarantined as expired.`, 'warning');
    }
  };

  const runSimulation = (scenarioId: string, customPatients?: number, customHours?: number) => {
    const scenario = SIMULATION_SCENARIOS.find(s => s.id === scenarioId);
    if (!scenario) return;

    setIsSimulating(true);
    setActiveSimulation(scenario);

    setTimeout(() => {
      const before: Record<BloodGroup, number> = { 'O+': 18, 'O-': 21, 'A+': 10, 'A-': 22, 'B+': 8, 'B-': 12, 'AB+': 6, 'AB-': 30 };
      const after: Record<BloodGroup, number> = { ...before };

      scenario.affectedGroups.forEach(ag => {
        after[ag.group] = ag.postRisk;
      });

      const totalSurge = scenario.affectedGroups.reduce((acc, curr) => acc + curr.surgeUnits, 0);

      setSimulationResults({
        beforeRisks: before,
        afterRisks: after,
        deficitIncrease: totalSurge,
        actions: scenario.recommendedActions,
        isExecuted: false
      });

      setIsSimulating(false);
      addAuditLog(
        'Emergency Digital Twin Run',
        `Simulated: ${scenario.name} (${customPatients || scenario.expectedPatients} patients, ${customHours || scenario.durationHours} hrs). Generated AI response plan.`,
        'SIMULATION'
      );
      showToast(`Emergency Twin generated response strategy for: ${scenario.name}`, 'success');
    }, 900);
  };

  const resetSimulation = () => {
    setActiveSimulation(null);
    setSimulationResults(null);
    showToast('Simulation reset to baseline operations.', 'info');
  };

  const createDonorCampaign = (group: BloodGroup, targetCount: number, reason: string) => {
    const newCamp: DonorCampaign = {
      id: `cmp-${Date.now()}`,
      targetGroup: group,
      reason,
      targetCount,
      status: 'Active',
      sentCount: Math.min(targetCount, 25),
      responseCount: 0,
      createdAt: '23 Aug 2026, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setCampaigns(prev => [newCamp, ...prev]);
    addAuditLog('Donor Campaign Created', `Initiated targeted ${group} donor campaign for ${targetCount} donors. Reason: ${reason}`, 'ALERT');
    showToast(`✓ Targeted ${group} Donor Campaign launched to ${newCamp.sentCount} donors!`, 'success');
  };

  const sendDonorNotification = (campaignId: string) => {
    setCampaigns(prev =>
      prev.map(c => {
        if (c.id === campaignId) {
          const sent = c.sentCount + 15;
          const responses = c.responseCount + Math.floor(Math.random() * 5 + 3);
          return { ...c, sentCount: sent, responseCount: responses };
        }
        return c;
      })
    );
    showToast('Broadcasted SMS / WhatsApp / App notification beacons to donor pool!', 'success');
  };

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev =>
      prev.map(a => (a.id === id ? { ...a, status: 'ACKNOWLEDGED' } : a))
    );
    showToast('Alert marked as acknowledged.', 'info');
  };

  const assignAlert = (id: string, assignedTo: string) => {
    setAlerts(prev =>
      prev.map(a => (a.id === id ? { ...a, status: 'ASSIGNED', assignedTo } : a))
    );
    showToast(`Alert assigned to ${assignedTo}.`, 'info');
  };

  const resolveAlert = (id: string) => {
    setAlerts(prev =>
      prev.map(a => (a.id === id ? { ...a, status: 'RESOLVED', severity: 'RESOLVED' } : a))
    );
    showToast('Alert successfully marked as resolved.', 'success');
  };

  const openExplanation = (recommendation: TransferRecommendation) => {
    setExplanationModal({ isOpen: true, recommendation });
  };

  const closeExplanation = () => {
    setExplanationModal({ isOpen: false, recommendation: null });
  };

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        userRole,
        userEmail,
        userName,
        activeTab,
        selectedRegion,
        facilities,
        inventory,
        recommendations,
        alerts,
        donors,
        campaigns,
        auditLogs,
        activeSimulation,
        simulationResults,
        isSimulating,
        explanationModal,
        workflowModalOpen,
        toasts,
        login,
        loginDemo,
        logout,
        setActiveTab,
        setSelectedRegion,
        approveRecommendation,
        rejectRecommendation,
        modifyRecommendation,
        addInventoryItem,
        updateInventoryStatus,
        markExpired,
        runSimulation,
        resetSimulation,
        createDonorCampaign,
        sendDonorNotification,
        acknowledgeAlert,
        assignAlert,
        resolveAlert,
        openExplanation,
        closeExplanation,
        setWorkflowModalOpen,
        showToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
