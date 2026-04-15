import { Contact } from '@/types';
import { formatDate } from '@/utils/format';
import styles from './ContactsTable.module.css';

interface ContactsTableProps {
  contacts: Contact[];
  searchQuery: string;
}

function highlight(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className={styles.highlight}>
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function ContactsTable({ contacts, searchQuery }: ContactsTableProps) {
  if (contacts.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>🔎</span>
        <p className={styles.emptyTitle}>No contacts found</p>
        <p className={styles.emptySubtitle}>
          Try a different name, email or company.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Name</th>
            <th className={styles.th}>Email</th>
            <th className={styles.th}>Company</th>
            <th className={styles.th}>Role</th>
            <th className={`${styles.th} ${styles.thDate}`}>Added</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id} className={styles.row}>
              <td className={styles.td}>
                <div className={styles.nameCell}>
                  <div className={styles.avatar} aria-hidden="true">
                    {contact.name.charAt(0).toUpperCase()}
                  </div>
                  <span className={styles.name}>
                    {highlight(contact.name, searchQuery)}
                  </span>
                </div>
              </td>
              <td className={styles.td}>
                <a
                  href={`mailto:${contact.email}`}
                  className={styles.emailLink}
                >
                  {highlight(contact.email, searchQuery)}
                </a>
              </td>
              <td className={styles.td}>
                <span className={styles.companyBadge}>
                  {highlight(contact.company, searchQuery)}
                </span>
              </td>
              <td className={`${styles.td} ${styles.tdRole}`}>
                {contact.role}
              </td>
              <td className={`${styles.td} ${styles.tdDate}`}>
                {formatDate(contact.createdAt, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
