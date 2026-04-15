'use client';

import { Contact } from '@/types';
import styles from './ContactsTable.module.css';

interface ContactsTableProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

// Deterministic hue from name for avatar colour
function avatarHue(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % 360;
}

export function ContactsTable({ contacts, onEdit, onDelete }: ContactsTableProps) {
  if (contacts.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon} aria-hidden="true">📭</span>
        <p className={styles.emptyTitle}>No contacts yet</p>
        <p className={styles.emptyHint}>Add your first contact using the button above.</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table} aria-label="Contacts">
        <thead>
          <tr>
            <th className={styles.th} scope="col">Name</th>
            <th className={styles.th} scope="col">Email</th>
            <th className={styles.th} scope="col">Company</th>
            <th className={styles.th} scope="col">Phone</th>
            <th className={styles.th} scope="col">
              <span className={styles.srOnly}>Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => {
            const hue = avatarHue(contact.name);
            return (
              <tr key={contact.id} className={styles.row}>
                {/* Name + avatar */}
                <td className={styles.td}>
                  <div className={styles.nameCell}>
                    <div
                      className={styles.avatar}
                      style={{
                        background: `hsl(${hue}, 60%, 88%)`,
                        color: `hsl(${hue}, 50%, 30%)`,
                      }}
                      aria-hidden="true"
                    >
                      {getInitials(contact.name)}
                    </div>
                    <span className={styles.contactName}>{contact.name}</span>
                  </div>
                </td>

                {/* Email */}
                <td className={styles.td}>
                  <a href={`mailto:${contact.email}`} className={styles.emailLink}>
                    {contact.email}
                  </a>
                </td>

                {/* Company */}
                <td className={styles.td}>
                  <span className={styles.company}>{contact.company}</span>
                </td>

                {/* Phone */}
                <td className={styles.td}>
                  <a href={`tel:${contact.phone}`} className={styles.phone}>
                    {contact.phone}
                  </a>
                </td>

                {/* Actions */}
                <td className={`${styles.td} ${styles.actionsCell}`}>
                  <div className={styles.actions}>
                    <button
                      className={styles.editBtn}
                      onClick={() => onEdit(contact)}
                      aria-label={`Edit ${contact.name}`}
                    >
                      Edit
                    </button>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => onDelete(contact)}
                      aria-label={`Delete ${contact.name}`}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
