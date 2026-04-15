import Link from 'next/link';
import styles from './not-found.module.css';

export default function ContactNotFound() {
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.content}>
          <span className={styles.icon}>🔍</span>
          <h1 className={styles.title}>Contact not found</h1>
          <p className={styles.description}>
            The contact you&apos;re looking for doesn&apos;t exist or may have been removed.
          </p>
          <Link href="/contacts" className={styles.backLink}>
            ← Back to Contacts
          </Link>
        </div>
      </div>
    </div>
  );
}
