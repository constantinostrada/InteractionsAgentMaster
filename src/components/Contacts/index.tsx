'use client';

import { useState, useMemo } from 'react';
import { Contact } from '@/types';
import { ContactStats } from './ContactStats';
import { ContactSearch } from './ContactSearch';
import { ContactsTable } from './ContactsTable';
import styles from './Contacts.module.css';

interface ContactsProps {
  contacts: Contact[];
}

function filterContacts(contacts: Contact[], query: string): Contact[] {
  const q = query.trim().toLowerCase();
  if (!q) return contacts;
  return contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.company.toLowerCase().includes(q)
  );
}

export function Contacts({ contacts }: ContactsProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = useMemo(
    () => filterContacts(contacts, searchQuery),
    [contacts, searchQuery]
  );

  return (
    <section className={styles.section} id="contacts">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Contacts</h2>
          <p className={styles.subtitle}>
            Manage and explore your contact directory
          </p>
        </div>

        <ContactStats contacts={contacts} />

        <div className={styles.tableSection}>
          <ContactSearch
            value={searchQuery}
            onChange={setSearchQuery}
            resultCount={filteredContacts.length}
            totalCount={contacts.length}
          />
          <ContactsTable
            contacts={filteredContacts}
            searchQuery={searchQuery}
          />
        </div>
      </div>
    </section>
  );
}
