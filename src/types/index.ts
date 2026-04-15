// Common types for the InteractionsAgentMaster application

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

// Contact types
export type ContactStatus = 'active' | 'inactive' | 'pending';

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  status: ContactStatus;
  notes?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type ContactFormData = Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>;