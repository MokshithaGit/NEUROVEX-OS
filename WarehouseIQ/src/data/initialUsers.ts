export interface WarehouseUser {
  id: string;
  name: string;
  role: 'Operations Director' | 'Floor Supervisor' | 'Autonomous Fleet Lead' | 'Picker Operator' | 'Quality Control Engineer';
  zone: string;
  status: 'ON_SHIFT' | 'ON_BREAK' | 'OFFLINE';
  avatarInitials: string;
  picksCompletedToday: number;
  accuracyScore: number;
}

export const initialUsers: WarehouseUser[] = [
  { id: 'USR-001', name: 'Dr. Elena Vance', role: 'Operations Director', zone: 'Control Center HQ', status: 'ON_SHIFT', avatarInitials: 'EV', picksCompletedToday: 0, accuracyScore: 99.8 },
  { id: 'USR-002', name: 'Marcus Sterling', role: 'Autonomous Fleet Lead', zone: 'AGV Hub & Robotics', status: 'ON_SHIFT', avatarInitials: 'MS', picksCompletedToday: 142, accuracyScore: 99.9 },
  { id: 'USR-003', name: 'Aaliyah Chen', role: 'Quality Control Engineer', zone: 'Station QC-1', status: 'ON_SHIFT', avatarInitials: 'AC', picksCompletedToday: 88, accuracyScore: 99.4 },
  { id: 'USR-004', name: 'Devon Miller', role: 'Picker Operator', zone: 'Zone A Tech', status: 'ON_SHIFT', avatarInitials: 'DM', picksCompletedToday: 116, accuracyScore: 98.9 },
  { id: 'USR-005', name: 'Sarah Kowalski', role: 'Floor Supervisor', zone: 'Zone D Cold Chain', status: 'ON_SHIFT', avatarInitials: 'SK', picksCompletedToday: 42, accuracyScore: 99.1 }
];
