import { Contact } from '@/types';
import { getContactInitials, getContactFullName } from '@/lib/contacts';
import { formatDate } from '@/utils/format';
import styles from './ContactDetail.module.css';

interface ContactDetailProps {
  contact: Contact;
}

interface InfoRowProps {
  label: string;
  value?: string;
}

function InfoRow({ label, value }: InfoRowProps) {
  if (!value) return null;
  return (
    <div className={styles.infoRow}>
      <span className={styles.infoLabel}>{label}</span>
      <span className={styles.infoValue}>{value}</span>
    </div>
  );
}

export function ContactDetail({ contact }: ContactDetailProps) {
  return (
    <div className={styles.detail}>
      {/* ── Header ──────────────────────────────────── */}
      <div className={styles.header}>
        <div className={styles.avatar}>{getContactInitials(contact)}</div>
        <div className={styles.headerInfo}>
          <h2 className={styles.name}>{getContactFullName(contact)}</h2>
          {(contact.role || contact.company) && (
            <p className={styles.headline}>
              {[contact.role, contact.company].filter(Boolean).join(' · ')}
            </p>
          )}
          <span
            className={`${styles.badge} ${styles[`badge_${contact.status}`]}`}
          >
            {contact.status}
          </span>
        </div>
      </div>

      {/* ── Contact info ────────────────────────────── */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Contact information</h3>
        <div className={styles.infoGrid}>
          <InfoRow label="Email" value={contact.email} />
          <InfoRow label="Phone" value={contact.phone} />
          <InfoRow label="Company" value={contact.company} />
          <InfoRow label="Role" value={contact.role} />
        </div>
      </section>

      {/* ── Notes ───────────────────────────────────── */}
      {contact.notes && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Notes</h3>
          <p className={styles.notes}>{contact.notes}</p>
        </section>
      )}

      {/* ── Meta ────────────────────────────────────── */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Activity</h3>
        <div className={styles.infoGrid}>
          <InfoRow label="Created" value={formatDate(contact.createdAt)} />
          <InfoRow label="Last updated" value={formatDate(contact.updatedAt)} />
        </div>
      </section>
    </div>
  );
}
