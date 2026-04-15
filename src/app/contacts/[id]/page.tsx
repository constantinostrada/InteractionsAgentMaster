import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getContact,
  getContactFullName,
  updateContact,
} from '@/lib/contacts';
import { ContactDetail } from '@/components/contacts/ContactDetail';
import { EditContactClient } from '@/components/contacts/EditContactClient';
import { ContactFormData } from '@/types';
import styles from './contact-detail.module.css';

interface PageProps {
  params: { id: string };
  searchParams: { edit?: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const contact = await getContact(params.id);
  if (!contact) return { title: 'Contact not found' };

  return {
    title: `${getContactFullName(contact)} | Contacts`,
    description: `View and edit contact details for ${getContactFullName(contact)}.`,
  };
}

export default async function ContactDetailPage({ params, searchParams }: PageProps) {
  const contact = await getContact(params.id);

  if (!contact) {
    notFound();
  }

  const isEditing = searchParams.edit === '1';

  async function handleUpdate(data: ContactFormData) {
    'use server';
    await updateContact(params.id, data);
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
          <span className={styles.breadcrumbCurrent}>
            {getContactFullName(contact)}
          </span>
        </nav>

        <div className={styles.card}>
          {/* ── Card header ───────────────────────────── */}
          <div className={styles.cardHeader}>
            <div className={styles.tabGroup} role="tablist">
              <Link
                href={`/contacts/${params.id}`}
                className={`${styles.tab} ${!isEditing ? styles.tabActive : ''}`}
                role="tab"
                aria-selected={!isEditing}
              >
                Details
              </Link>
              <Link
                href={`/contacts/${params.id}?edit=1`}
                className={`${styles.tab} ${isEditing ? styles.tabActive : ''}`}
                role="tab"
                aria-selected={isEditing}
              >
                Edit
              </Link>
            </div>
          </div>

          {/* ── Card body ─────────────────────────────── */}
          <div className={styles.cardBody}>
            {isEditing ? (
              <EditContactClient contact={contact} onUpdate={handleUpdate} />
            ) : (
              <ContactDetail contact={contact} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
