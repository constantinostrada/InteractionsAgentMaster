import { Contact } from '@/types';
import { formatDate } from '@/utils/format';
import styles from './ContactStats.module.css';

interface ContactStatsProps {
  contacts: Contact[];
}

interface CompanyStat {
  company: string;
  count: number;
}

function getTopCompaniesByCount(contacts: Contact[], top: number): CompanyStat[] {
  const counts = contacts.reduce<Record<string, number>>((acc, contact) => {
    acc[contact.company] = (acc[contact.company] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([company, count]) => ({ company, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, top);
}

function getLastAddedContact(contacts: Contact[]): Contact | null {
  if (contacts.length === 0) return null;
  return contacts.reduce((latest, contact) =>
    contact.createdAt > latest.createdAt ? contact : latest
  );
}

export function ContactStats({ contacts }: ContactStatsProps) {
  const topCompanies = getTopCompaniesByCount(contacts, 3);
  const lastContact = getLastAddedContact(contacts);
  const maxCount = topCompanies[0]?.count ?? 1;

  return (
    <div className={styles.statsGrid}>
      {/* Total contacts */}
      <div className={styles.card}>
        <div className={styles.cardIcon}>👥</div>
        <div className={styles.cardBody}>
          <span className={styles.cardLabel}>Total Contacts</span>
          <span className={styles.cardValue}>{contacts.length}</span>
        </div>
      </div>

      {/* Top 3 companies */}
      <div className={`${styles.card} ${styles.cardWide}`}>
        <div className={styles.cardIcon}>🏢</div>
        <div className={styles.cardBody}>
          <span className={styles.cardLabel}>Top Companies</span>
          {topCompanies.length === 0 ? (
            <span className={styles.emptyNote}>No contacts yet</span>
          ) : (
            <ul className={styles.companyList}>
              {topCompanies.map(({ company, count }) => (
                <li key={company} className={styles.companyItem}>
                  <div className={styles.companyMeta}>
                    <span className={styles.companyName}>{company}</span>
                    <span className={styles.companyCount}>
                      {count} {count === 1 ? 'contact' : 'contacts'}
                    </span>
                  </div>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      style={{ width: `${(count / maxCount) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Last added contact */}
      <div className={styles.card}>
        <div className={styles.cardIcon}>🕐</div>
        <div className={styles.cardBody}>
          <span className={styles.cardLabel}>Last Added</span>
          {lastContact ? (
            <div className={styles.lastContact}>
              <span className={styles.lastContactName}>{lastContact.name}</span>
              <span className={styles.lastContactMeta}>
                {lastContact.company}
              </span>
              <span className={styles.lastContactDate}>
                {formatDate(lastContact.createdAt, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
          ) : (
            <span className={styles.emptyNote}>No contacts yet</span>
          )}
        </div>
      </div>
    </div>
  );
}
