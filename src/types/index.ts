// ============================================
// Auth Types
// ============================================
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  status: UserStatus;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export interface Role {
  id: string;
  name: string;
  displayName: string;
  permissions: Permission[];
}

export interface Permission {
  id: string;
  action: string;
  subject: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// ============================================
// Property Types
// ============================================
export interface Property {
  id: string;
  code: string;
  title: string;
  description?: string;
  type: PropertyType;
  status: PropertyStatus;
  operationType: OperationType;
  salePrice?: number;
  rentPrice?: number;
  currency: string;
  address: string;
  neighborhood?: string;
  city: string;
  state: string;
  country: string;
  zipCode?: string;
  latitude?: number;
  longitude?: number;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  totalArea?: number;
  builtArea?: number;
  lotArea?: number;
  yearBuilt?: number;
  floors?: number;
  amenities?: Record<string, boolean>;
  features?: Record<string, any>;
  images: PropertyImage[];
  owner?: Owner;
  ownerId: string;
  agent?: User;
  agentId?: string;
  slug: string;
  isFeatured: boolean;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export type PropertyType = 'HOUSE' | 'APARTMENT' | 'LAND' | 'OFFICE' | 'COMMERCIAL' | 'WAREHOUSE' | 'OTHER';
export type PropertyStatus = 'DRAFT' | 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'RENTED' | 'INACTIVE';
export type OperationType = 'SALE' | 'RENT' | 'BOTH';

export interface PropertyImage {
  id: string;
  url: string;
  alt?: string;
  isPrimary: boolean;
  order: number;
}

export interface CreatePropertyDto {
  title: string;
  description?: string;
  type: PropertyType;
  operationType: OperationType;
  salePrice?: number;
  rentPrice?: number;
  currency?: string;
  address: string;
  neighborhood?: string;
  city: string;
  state: string;
  country?: string;
  zipCode?: string;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  totalArea?: number;
  builtArea?: number;
  lotArea?: number;
  yearBuilt?: number;
  ownerId: string;
  agentId?: string;
}

// ============================================
// Owner Types
// ============================================
export interface Owner {
  id: string;
  type: OwnerType;
  firstName?: string;
  lastName?: string;
  companyName?: string;
  legalName?: string;
  taxId?: string;
  email?: string;
  phone?: string;
  secondaryPhone?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  notes?: string;
  properties?: Property[];
  propertiesCount?: number;
  createdAt: string;
  updatedAt: string;
}

export type OwnerType = 'INDIVIDUAL' | 'COMPANY';

export interface CreateOwnerDto {
  type: OwnerType;
  firstName?: string;
  lastName?: string;
  companyName?: string;
  legalName?: string;
  taxId?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
}

// ============================================
// Client Types
// ============================================
export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  secondaryPhone?: string;
  source?: string;
  sourceDetail?: string;
  status: ClientStatus;
  budget?: number;
  preferences?: ClientPreferences;
  assignedTo?: User;
  assignedToId?: string;
  notes?: string;
  lastContactAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type ClientStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'SHOWING' | 'NEGOTIATING' | 'WON' | 'LOST';

export interface ClientPreferences {
  type?: PropertyType[];
  locations?: string[];
  minBedrooms?: number;
  maxBedrooms?: number;
  minArea?: number;
  maxArea?: number;
  features?: string[];
}

export interface CreateClientDto {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  source?: string;
  status?: ClientStatus;
  budget?: number;
  preferences?: ClientPreferences;
  assignedToId?: string;
  notes?: string;
}

// ============================================
// Transaction Types
// ============================================
export interface Transaction {
  id: string;
  code: string;
  type: TransactionType;
  status: TransactionStatus;
  property: Property;
  propertyId: string;
  client: Client;
  clientId: string;
  agent?: User;
  agentId?: string;
  amount: number;
  currency: string;
  commission?: number;
  commissionPercent?: number;
  deposit?: number;
  startDate?: string;
  endDate?: string;
  closingDate?: string;
  notes?: string;
  documents?: TransactionDocument[];
  createdAt: string;
  updatedAt: string;
}

export type TransactionType = 'SALE' | 'RENT';
export type TransactionStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface TransactionDocument {
  id: string;
  name: string;
  url: string;
  type: string;
}

// ============================================
// API Types
// ============================================
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: ApiMeta;
}

export interface ApiMeta {
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
  timestamp?: string;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any[];
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

// ============================================
// Dashboard Types
// ============================================
export interface DashboardStats {
  totalProperties: number;
  propertiesChange: number;
  totalClients: number;
  clientsChange: number;
  activeTransactions: number;
  transactionsChange: number;
  totalRevenue: number;
  revenueChange: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
  }[];
}

// ============================================
// UI Types
// ============================================
export interface MenuItem {
  name: string;
  label: string;
  icon: any;
  path: string;
  permission?: string;
  children?: MenuItem[];
}

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface TableColumn<T = any> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: T) => any;
}

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}
