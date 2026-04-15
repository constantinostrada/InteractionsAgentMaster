import type { Metadata } from 'next';
import Link from 'next/link';
import { getContacts, getContactInitials, getContactFullName } from '@/lib/contacts';
import styles from './contacts.module.css';

export const metadata: Metadata = {
  title: 'Contacts | InteractionsAgentMaster',
  description: 'Manage your contacts.',
};

export default async function ContactsPage() {
  const contacts = await getContacts();

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Contacts</h1>
            <p className={styles.subtitle}>
              {contacts.length} contact{contacts.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link href="/contacts/new" className={styles.newButton}>
            + New Contact
          </Link>
        </header>

        {contacts.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>👥</span>
            <p className={styles.emptyText}>No contacts yet.</p>
            <Link href="/contacts/new" className={styles.newButton}>
              Add your first contact
            </Link>
          </div>
        ) : (
          <ul className={styles.list}>
            {contacts.map((contact) => (
              <li key={contact.id}>
                <Link href={`/contacts/${contact.id}`} className={styles.card}>
                  <div className={styles.avatar}>
                    {getContactInitials(contact)}
                  </div>
                  <div className={styles.info}>
                    <span className={styles.name}>
                      {getContactFullName(contact)}
                    </span>
                    <span className={styles.meta}>
                      {contact.role && contact.company
                        ? `${contact.role} · ${contact.company}`
                        : contact.role || contact.company || contact.email}
                    </span>
                  </div>
                  <span
                    className={`${styles.badge} ${styles[`badge_${contact.status}`]}`}
                  >
                    {contact.status}
                  </span>
                  <span className={styles.chevron}>›</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
