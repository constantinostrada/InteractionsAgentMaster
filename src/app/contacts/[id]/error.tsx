'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import styles from './error.module.css';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ContactDetailError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Contact detail error:', error);
  }, [error]);

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.content}>
          <span className={styles.icon}>⚠️</span>
          <h1 className={styles.title}>Something went wrong</h1>
          <p className={styles.description}>
            We couldn&apos;t load this contact. Please try again.
          </p>
          <div className={styles.actions}>
            <button className={styles.retryButton} onClick={reset}>
              Try again
            </button>
            <Link href="/contacts" className={styles.backLink}>
              ← Back to Contacts
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
