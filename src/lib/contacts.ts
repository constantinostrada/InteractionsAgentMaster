// In-memory contact store with mock data

import { Contact, ContactFormData } from '@/types';

function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

const now = new Date();

const initialContacts: Contact[] = [
  {
    id: generateId(),
    name: 'Alice Johnson',
    email: 'alice.johnson@acme.com',
    company: 'Acme Corp',
    phone: '+1 (555) 012-3456',
    createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    name: 'Bob Martinez',
    email: 'bob.martinez@globex.io',
    company: 'Globex Solutions',
    phone: '+1 (555) 234-5678',
    createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    name: 'Carol White',
    email: 'carol.white@initech.dev',
    company: 'Initech',
    phone: '+1 (555) 345-6789',
    createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    name: 'David Kim',
    email: 'david.kim@umbrella.net',
    company: 'Umbrella LLC',
    phone: '+1 (555) 456-7890',
    createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: generateId(),
    name: 'Eva Rossi',
    email: 'eva.rossi@soylent.com',
    company: 'Soylent Green',
    phone: '+39 02 1234 5678',
    createdAt: now,
    updatedAt: now,
  },
];

// Singleton store — survives HMR in development, resets on cold start
let contacts: Contact[] = [...initialContacts];

export function getContacts(): Contact[] {
  return [...contacts].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );
}

export function getContactById(id: string): Contact | undefined {
  return contacts.find((c) => c.id === id);
}

export function createContact(data: ContactFormData): Contact {
  const timestamp = new Date();
  const contact: Contact = {
    id: generateId(),
    ...data,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  contacts = [contact, ...contacts];
  return contact;
}

export function updateContact(
  id: string,
  data: ContactFormData
): Contact | null {
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) return null;

  const updated: Contact = {
    ...contacts[index],
    ...data,
    updatedAt: new Date(),
  };
  contacts = [
    ...contacts.slice(0, index),
    updated,
    ...contacts.slice(index + 1),
  ];
  return updated;
}

export function deleteContact(id: string): boolean {
  const before = contacts.length;
  contacts = contacts.filter((c) => c.id !== id);
  return contacts.length < before;
}
