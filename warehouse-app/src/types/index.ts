import { Timestamp } from 'firebase/firestore';

// ==========================================
// ENUMS
// ==========================================

export enum MaterialCategory {
  AUDIO = 'audio',
  VIDEO = 'video',
  LIGHTS = 'lights',
  CABLES = 'cables',
  ACCESSORIES = 'accessories',
  POWER = 'power',
  RIGGING = 'rigging',
  CASES = 'cases'
}

export enum MaterialStatus {
  AVAILABLE = 'available',
  RENTED = 'rented',
  DAMAGED = 'damaged',
  REPAIR = 'repair',
  LOST = 'lost',
  RETIRED = 'retired'
}

export enum ContainerType {
  FLIGHTCASE = 'flightcase',
  RACK = 'rack',
  CRATE = 'crate',
  BAG = 'bag',
  BOX = 'box'
}

export enum EventStatus {
  DRAFT = 'draft',
  CONFIRMED = 'confirmed',
  READY = 'ready',
  OUT = 'out',
  INCOMPLETE = 'incomplete',
  COMPLETE = 'complete',
  CANCELLED = 'cancelled'
}

export enum RepairStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  WAITING_PARTS = 'waiting_parts',
  COMPLETED = 'completed',
  UNREPAIRABLE = 'unrepairable'
}

export enum UserRole {
  ADMIN = 'admin',
  WAREHOUSE = 'warehouse',
  TECHNICIAN = 'technician',
  VIEWER = 'viewer'
}

export enum LogAction {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  CHECKOUT = 'checkout',
  RETURN = 'return',
  REPAIR = 'repair',
  MOVE = 'move',
  SEAL = 'seal',
  UNSEAL = 'unseal'
}

// ==========================================
// INTERFACES
// ==========================================

export interface Material {
  id: string;
  name: string;
  category: MaterialCategory;
  serialNumber?: string;
  qrCode: string;
  barcode?: string;
  status: MaterialStatus;
  position: {
    zone: string;
    level: number;
    shelf?: string;
  };
  containerId?: string;
  notes?: string;
  imageUrl?: string;
  purchaseDate?: Timestamp;
  purchasePrice?: number;
  rentalPricePerDay?: number;
  currentEventId?: string;
  lastEventId?: string;
  lastMovement?: Timestamp;
  totalRentals: number;
  createdAt: Timestamp;
  createdBy: string;
  updatedAt: Timestamp;
  updatedBy: string;
}

export interface Container {
  id: string;
  name: string;
  type: ContainerType;
  qrCode: string;
  materialIds: string[];
  sealed: boolean;
  sealedAt?: Timestamp;
  sealedBy?: string;
  currentLocation?: {
    type: 'warehouse' | 'event' | 'transit';
    zone?: string;
    eventId?: string;
  };
  capacity?: number;
  weight?: number;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
  currentEventId?: string;
  lastEventId?: string;
  totalUses: number;
  createdAt: Timestamp;
  createdBy: string;
  updatedAt: Timestamp;
  updatedBy: string;
}

export interface Event {
  id: string;
  eventCode: string;
  qrCode: string;
  clientName: string;
  clientContact?: string;
  clientEmail?: string;
  clientPhone?: string;
  startDate: Timestamp;
  endDate: Timestamp;
  pickupDate?: Timestamp;
  returnDate?: Timestamp;
  status: EventStatus;
  materialIds: string[];
  containerIds: string[];
  checkedOutMaterials: {
    [materialId: string]: {
      timestamp: Timestamp;
      userId: string;
      condition: 'ok' | 'damaged';
    };
  };
  returnedMaterials: {
    [materialId: string]: {
      timestamp: Timestamp;
      userId: string;
      condition: 'ok' | 'damaged' | 'missing';
      notes?: string;
    };
  };
  isComplete: boolean;
  missingItems?: string[];
  damagedItems?: string[];
  notes?: string;
  venue?: string;
  totalValue?: number;
  createdAt: Timestamp;
  createdBy: string;
  updatedAt: Timestamp;
  updatedBy: string;
}

export interface Repair {
  id: string;
  materialId: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  reportedBy: string;
  reportedAt: Timestamp;
  status: RepairStatus;
  assignedTo?: string;
  startDate?: Timestamp;
  estimatedEndDate?: Timestamp;
  actualEndDate?: Timestamp;
  estimatedCost?: number;
  actualCost?: number;
  parts?: {
    name: string;
    cost: number;
  }[];
  notes?: string;
  resolutionNotes?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Log {
  id: string;
  action: LogAction;
  entityType: 'material' | 'container' | 'event' | 'repair';
  entityId: string;
  details?: {
    from?: any;
    to?: any;
    reason?: string;
    [key: string]: any;
  };
  userId: string;
  userName: string;
  timestamp: Timestamp;
  ipAddress?: string;
  userAgent?: string;
  offline?: boolean;
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  permissions: {
    canCheckout: boolean;
    canReturn: boolean;
    canRepair: boolean;
    canManageInventory: boolean;
    canManageEvents: boolean;
    canViewReports: boolean;
  };
  isActive: boolean;
  createdAt: Timestamp;
  lastLogin?: Timestamp;
}

export interface Settings {
  id: 'global';
  warehouse: {
    zones: string[];
    maxLevels: number;
    defaultZone: string;
  };
  qrCodePrefix: {
    material: string;
    container: string;
    event: string;
  };
  nextCounters: {
    material: number;
    container: number;
    event: number;
  };
  autoCompleteEvents: boolean;
  requirePhotosOnDamage: boolean;
  allowPartialReturns: boolean;
  notifications: {
    email: string[];
    onIncompleteEvent: boolean;
    onDamage: boolean;
    onLowStock: boolean;
  };
  updatedAt: Timestamp;
  updatedBy: string;
}

// ==========================================
// UI STATE TYPES
// ==========================================

export interface ScannedItem {
  id: string;
  type: 'material' | 'container';
  name: string;
  qrCode: string;
  materialCount?: number;
  data?: Material | Container;
}

export interface ReturnCondition {
  materialId: string;
  condition: 'ok' | 'damaged' | 'missing';
  notes?: string;
}

export interface DashboardStats {
  available: number;
  rented: number;
  damaged: number;
  inRepair: number;
}

export interface Alert {
  id: string;
  type: 'incomplete_event' | 'long_repair' | 'missing_material';
  severity: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  eventId?: string;
  materialId?: string;
  createdAt: Date;
}
