'use client';

import { ChangeEvent } from 'react';
import styles from './ContactSearch.module.css';

interface ContactSearchProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}

export function ContactSearch({
  value,
  onChange,
  resultCount,
  totalCount,
}: ContactSearchProps) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onChange(e.target.value);
  }

  function handleClear() {
    onChange('');
  }

  const isFiltered = value.trim().length > 0;

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrapper}>
        <span className={styles.searchIcon} aria-hidden="true">
          🔍
        </span>
        <input
          type="search"
          className={styles.input}
          placeholder="Search by name, email or company…"
          value={value}
          onChange={handleChange}
          aria-label="Search contacts"
        />
        {isFiltered && (
          <button
            className={styles.clearButton}
            onClick={handleClear}
            aria-label="Clear search"
            type="button"
          >
            ✕
          </button>
        )}
      </div>

      <span className={styles.resultCount}>
        {isFiltered ? (
          <>
            <strong>{resultCount}</strong> of {totalCount} contacts
          </>
        ) : (
          <>
            <strong>{totalCount}</strong> contacts
          </>
        )}
      </span>
    </div>
  );
}
