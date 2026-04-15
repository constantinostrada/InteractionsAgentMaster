// Common types for the InteractionsAgentMaster application

// ---------------------------------------------------------------------------
// Contact types
// ---------------------------------------------------------------------------

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  createdAt: Date;
}

/** Fields allowed for client-side creation (id and createdAt are generated) */
export type CreateContactInput = Omit<Contact, 'id' | 'createdAt'>;

/** All fields are optional when updating a contact */
export type UpdateContactInput = Partial<CreateContactInput>;

// --- Filter types -----------------------------------------------------------

/** Sort direction for ordered queries */
export type SortDirection = 'asc' | 'desc';

/** Contact fields that can be used as sort keys */
export type ContactSortField = keyof Pick<Contact, 'name' | 'email' | 'company' | 'createdAt'>;

/** Filters that can be applied when querying contacts */
export interface ContactFilters {
  /** Full-text search across name, email, and company */
  search?: string;
  /** Filter by exact company name */
  company?: string;
  /** Filter contacts created on or after this date */
  createdAfter?: Date;
  /** Filter contacts created on or before this date */
  createdBefore?: Date;
}

/** Sorting options for contact queries */
export interface ContactSortOptions {
  field: ContactSortField;
  direction: SortDirection;
}

// --- Pagination types -------------------------------------------------------

/** Input parameters for paginated queries */
export interface PaginationParams {
  /** 1-based page number */
  page: number;
  /** Number of items per page */
  limit: number;
}

/** Pagination metadata included in paginated responses */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

/** Combined query parameters for listing contacts */
export interface ContactQueryParams {
  filters?: ContactFilters;
  sort?: ContactSortOptions;
  pagination?: PaginationParams;
}

/** Paginated result set for contacts */
export interface PaginatedContacts {
  data: Contact[];
  pagination: PaginationMeta;
}

// ---------------------------------------------------------------------------

export interface Agent {
  id: string;
  name: string;
  type: 'conversational' | 'task-based' | 'analytical';
  status: 'active' | 'inactive' | 'maintenance';
  createdAt: Date;
  updatedAt: Date;
  config: AgentConfig;
}

export interface AgentConfig {
  maxConcurrentSessions: number;
  responseTimeout: number;
  retryAttempts: number;
  customSettings: Record<string, unknown>;
}

export interface Interaction {
  id: string;
  agentId: string;
  userId: string;
  sessionId: string;
  message: string;
  response: string;
  timestamp: Date;
  duration: number;
  success: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'viewer';
  createdAt: Date;
  lastActiveAt: Date;
}

export interface Session {
  id: string;
  userId: string;
  agentId: string;
  startedAt: Date;
  endedAt?: Date;
  interactionCount: number;
  status: 'active' | 'completed' | 'terminated';
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Component prop types
export interface ComponentWithChildren {
  children: React.ReactNode;
}

export interface ComponentWithClassName {
  className?: string;
}