// Contacts API utilities

import { Contact, ContactFormData } from '@/types';
import { apiClient } from '@/lib/api';

// ─── Mock data (used when the API is unavailable) ──────────────────────────

const MOCK_CONTACTS: Contact[] = [
  {
    id: '1',
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice.johnson@example.com',
    phone: '+1 (555) 123-4567',
    company: 'Acme Corp',
    role: 'Product Manager',
    status: 'active',
    notes: 'Key stakeholder for Q4 launch.',
    createdAt: '2024-01-15T09:00:00.000Z',
    updatedAt: '2024-03-10T14:22:00.000Z',
  },
  {
    id: '2',
    firstName: 'Bob',
    lastName: 'Smith',
    email: 'bob.smith@example.com',
    phone: '+1 (555) 987-6543',
    company: 'Globex',
    role: 'Engineer',
    status: 'active',
    notes: '',
    createdAt: '2024-02-01T11:30:00.000Z',
    updatedAt: '2024-02-01T11:30:00.000Z',
  },
  {
    id: '3',
    firstName: 'Carol',
    lastName: 'Williams',
    email: 'carol.williams@example.com',
    phone: '+1 (555) 222-3333',
    company: 'Initech',
    role: 'Designer',
    status: 'pending',
    notes: 'Awaiting contract sign-off.',
    createdAt: '2024-03-05T08:45:00.000Z',
    updatedAt: '2024-03-05T08:45:00.000Z',
  },
  {
    id: '4',
    firstName: 'David',
    lastName: 'Lee',
    email: 'david.lee@example.com',
    phone: '',
    company: '',
    role: 'Freelancer',
    status: 'inactive',
    notes: 'Contract ended.',
    createdAt: '2023-11-20T16:00:00.000Z',
    updatedAt: '2024-01-08T10:00:00.000Z',
  },
];

// ─── In-memory store (mirrors mock data for the demo) ─────────────────────

let contactsStore: Contact[] = [...MOCK_CONTACTS];

// ─── API functions ─────────────────────────────────────────────────────────

export async function getContacts(): Promise<Contact[]> {
  try {
    return await apiClient.get<Contact[]>('/contacts');
  } catch {
    // Fall back to mock data when the API is unavailable
    return contactsStore;
  }
}

export async function getContact(id: string): Promise<Contact | null> {
  try {
    return await apiClient.get<Contact>(`/contacts/${id}`);
  } catch {
    return contactsStore.find((c) => c.id === id) ?? null;
  }
}

export async function updateContact(
  id: string,
  data: ContactFormData
): Promise<Contact> {
  try {
    return await apiClient.put<Contact>(`/contacts/${id}`, data);
  } catch {
    const index = contactsStore.findIndex((c) => c.id === id);
    if (index === -1) throw new Error(`Contact with id "${id}" not found`);

    const updated: Contact = {
      ...contactsStore[index],
      ...data,
      id,
      updatedAt: new Date().toISOString(),
    };
    contactsStore[index] = updated;
    return updated;
  }
}

export async function createContact(data: ContactFormData): Promise<Contact> {
  try {
    return await apiClient.post<Contact>('/contacts', data);
  } catch {
    const newContact: Contact = {
      ...data,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    contactsStore = [...contactsStore, newContact];
    return newContact;
  }
}

export async function deleteContact(id: string): Promise<void> {
  try {
    await apiClient.delete(`/contacts/${id}`);
  } catch {
    contactsStore = contactsStore.filter((c) => c.id !== id);
  }
}

// ─── Helpers ───────────────────────────────────────────────────────────────

export function getContactFullName(contact: Contact): string {
  return `${contact.firstName} ${contact.lastName}`;
}

export function getContactInitials(contact: Contact): string {
  return `${contact.firstName.charAt(0)}${contact.lastName.charAt(0)}`.toUpperCase();
}
