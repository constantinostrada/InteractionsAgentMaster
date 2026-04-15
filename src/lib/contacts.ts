// Mock contact data and helper utilities for the contacts registry

import type {
  Contact,
  ContactFilters,
  ContactQueryParams,
  ContactSortOptions,
  PaginatedContacts,
  PaginationMeta,
  PaginationParams,
} from '@/types';

// ---------------------------------------------------------------------------
// Mock data — 10 sample contacts
// ---------------------------------------------------------------------------

export const MOCK_CONTACTS: Contact[] = [
  {
    id: 'c-001',
    name: 'Ana García',
    email: 'ana.garcia@techcorp.io',
    phone: '+34 612 345 678',
    company: 'TechCorp',
    createdAt: new Date('2024-01-15T09:23:00Z'),
  },
  {
    id: 'c-002',
    name: 'Carlos Méndez',
    email: 'carlos.mendez@soluciones.com',
    phone: '+34 688 901 234',
    company: 'Soluciones SA',
    createdAt: new Date('2024-02-03T14:10:00Z'),
  },
  {
    id: 'c-003',
    name: 'Laura Fernández',
    email: 'l.fernandez@innova.dev',
    phone: '+34 655 432 109',
    company: 'Innova Dev',
    createdAt: new Date('2024-02-20T08:45:00Z'),
  },
  {
    id: 'c-004',
    name: 'Martín López',
    email: 'martin.lopez@digitalbase.net',
    phone: '+34 699 876 543',
    company: 'Digital Base',
    createdAt: new Date('2024-03-05T11:30:00Z'),
  },
  {
    id: 'c-005',
    name: 'Sofía Ramírez',
    email: 'sofia.ramirez@nextstep.es',
    phone: '+34 617 654 321',
    company: 'NextStep',
    createdAt: new Date('2024-03-18T16:00:00Z'),
  },
  {
    id: 'c-006',
    name: 'Javier Torres',
    email: 'j.torres@techcorp.io',
    phone: '+34 633 210 987',
    company: 'TechCorp',
    createdAt: new Date('2024-04-02T10:15:00Z'),
  },
  {
    id: 'c-007',
    name: 'Elena Ruiz',
    email: 'elena.ruiz@soluciones.com',
    phone: '+34 671 098 765',
    company: 'Soluciones SA',
    createdAt: new Date('2024-04-22T13:50:00Z'),
  },
  {
    id: 'c-008',
    name: 'Pablo Sánchez',
    email: 'pablo.sanchez@cloudvision.io',
    phone: '+34 644 567 890',
    company: 'Cloud Vision',
    createdAt: new Date('2024-05-07T09:05:00Z'),
  },
  {
    id: 'c-009',
    name: 'Lucía Moreno',
    email: 'lucia.moreno@innova.dev',
    phone: '+34 608 234 567',
    company: 'Innova Dev',
    createdAt: new Date('2024-05-29T15:40:00Z'),
  },
  {
    id: 'c-010',
    name: 'Andrés Navarro',
    email: 'andres.navarro@cloudvision.io',
    phone: '+34 622 789 012',
    company: 'Cloud Vision',
    createdAt: new Date('2024-06-14T12:20:00Z'),
  },
];

// ---------------------------------------------------------------------------
// Helper utilities
// ---------------------------------------------------------------------------

/**
 * Apply text search and field filters to a list of contacts.
 */
function applyFilters(contacts: Contact[], filters: ContactFilters): Contact[] {
  return contacts.filter((contact) => {
    if (filters.search) {
      const query = filters.search.toLowerCase();
      const matchesSearch =
        contact.name.toLowerCase().includes(query) ||
        contact.email.toLowerCase().includes(query) ||
        contact.company.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    if (filters.company && contact.company !== filters.company) {
      return false;
    }

    if (filters.createdAfter && contact.createdAt < filters.createdAfter) {
      return false;
    }

    if (filters.createdBefore && contact.createdAt > filters.createdBefore) {
      return false;
    }

    return true;
  });
}

/**
 * Sort contacts by a given field and direction.
 */
function applySort(contacts: Contact[], sort: ContactSortOptions): Contact[] {
  return [...contacts].sort((a, b) => {
    const aVal = a[sort.field];
    const bVal = b[sort.field];

    let comparison = 0;
    if (aVal instanceof Date && bVal instanceof Date) {
      comparison = aVal.getTime() - bVal.getTime();
    } else if (typeof aVal === 'string' && typeof bVal === 'string') {
      comparison = aVal.localeCompare(bVal);
    }

    return sort.direction === 'asc' ? comparison : -comparison;
  });
}

/**
 * Slice a list of contacts into a page and build the pagination metadata.
 */
function applyPagination(
  contacts: Contact[],
  params: PaginationParams
): { data: Contact[]; pagination: PaginationMeta } {
  const { page, limit } = params;
  const total = contacts.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const data = contacts.slice(start, start + limit);

  const pagination: PaginationMeta = {
    page,
    limit,
    total,
    totalPages,
    hasPreviousPage: page > 1,
    hasNextPage: page < totalPages,
  };

  return { data, pagination };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Query the mock contact registry with optional filtering, sorting and
 * pagination.
 *
 * @example
 * // First page, 5 contacts per page, sorted by name ascending
 * const result = queryContacts({
 *   sort: { field: 'name', direction: 'asc' },
 *   pagination: { page: 1, limit: 5 },
 * });
 */
export function queryContacts(params: ContactQueryParams = {}): PaginatedContacts {
  const {
    filters = {},
    sort = { field: 'createdAt', direction: 'desc' },
    pagination = { page: 1, limit: 10 },
  } = params;

  let result = applyFilters(MOCK_CONTACTS, filters);
  result = applySort(result, sort);

  return applyPagination(result, pagination);
}

/**
 * Find a single contact by id. Returns `undefined` if not found.
 */
export function findContactById(id: string): Contact | undefined {
  return MOCK_CONTACTS.find((c) => c.id === id);
}

/**
 * Return the deduplicated list of company names present in the mock data,
 * sorted alphabetically. Useful for populating filter dropdowns.
 */
export function getCompanyList(): string[] {
  const companies = new Set(MOCK_CONTACTS.map((c) => c.company));
  return Array.from(companies).sort((a, b) => a.localeCompare(b));
}
