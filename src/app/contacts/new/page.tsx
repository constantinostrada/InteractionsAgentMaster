import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createContact } from '@/lib/contacts';
import { ContactFormData } from '@/types';
import { NewContactClient } from '@/components/contacts/NewContactClient';
import styles from './new-contact.module.css';

export const metadata: Metadata = {
  title: 'New Contact | InteractionsAgentMaster',
  description: 'Add a new contact.',
};

export default function NewContactPage() {
  async function handleCreate(data: ContactFormData) {
    'use server';
    const contact = await createContact(data);
    redirect(`/contacts/${contact.id}`);
  }

  return (
    <div className={styles.page}>
      <div className="container">
        {/* ── Breadcrumb ────────────────────────────── */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/contacts" className={styles.breadcrumbLink}>
            ← Contacts
          </Link>
          <span className={styles.breadcrumbSep}>/</span>
          <span className={styles.breadcrumbCurrent}>New contact</span>
        </nav>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h1 className={styles.title}>New contact</h1>
            <p className={styles.subtitle}>Fill in the details below to create a new contact.</p>
          </div>
          <div className={styles.cardBody}>
            <NewContactClient onCreate={handleCreate} />
          </div>
        </div>
      </div>
    </div>
  );
}
