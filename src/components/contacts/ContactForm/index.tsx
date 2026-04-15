'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Contact, ContactFormData, ContactStatus } from '@/types';
import { isValidEmail, isNotEmpty } from '@/utils/validation';
import styles from './ContactForm.module.css';

interface FieldError {
  firstName?: string;
  lastName?: string;
  email?: string;
}

interface ContactFormProps {
  contact?: Contact;
  onSubmit: (data: ContactFormData) => Promise<void>;
}

const STATUS_OPTIONS: ContactStatus[] = ['active', 'pending', 'inactive'];

export function ContactForm({ contact, onSubmit }: ContactFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [errors, setErrors] = useState<FieldError>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [form, setForm] = useState<ContactFormData>({
    firstName: contact?.firstName ?? '',
    lastName: contact?.lastName ?? '',
    email: contact?.email ?? '',
    phone: contact?.phone ?? '',
    company: contact?.company ?? '',
    role: contact?.role ?? '',
    status: contact?.status ?? 'active',
    notes: contact?.notes ?? '',
    avatarUrl: contact?.avatarUrl ?? '',
  });

  function validate(): boolean {
    const next: FieldError = {};
    if (!isNotEmpty(form.firstName)) next.firstName = 'First name is required.';
    if (!isNotEmpty(form.lastName)) next.lastName = 'Last name is required.';
    if (!isNotEmpty(form.email)) {
      next.email = 'Email is required.';
    } else if (!isValidEmail(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (name in errors) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleCancel() {
    router.back();
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitError(null);
    startTransition(async () => {
      try {
        await onSubmit(form);
      } catch (err) {
        setSubmitError(
          err instanceof Error ? err.message : 'Something went wrong. Please try again.'
        );
      }
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* ── Name row ─────────────────────────────────── */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="firstName">
            First name <span className={styles.required}>*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`}
            value={form.firstName}
            onChange={handleChange}
            disabled={isPending}
          />
          {errors.firstName && (
            <span className={styles.errorMsg}>{errors.firstName}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="lastName">
            Last name <span className={styles.required}>*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            className={`${styles.input} ${errors.lastName ? styles.inputError : ''}`}
            value={form.lastName}
            onChange={handleChange}
            disabled={isPending}
          />
          {errors.lastName && (
            <span className={styles.errorMsg}>{errors.lastName}</span>
          )}
        </div>
      </div>

      {/* ── Email ─────────────────────────────────────── */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">
          Email <span className={styles.required}>*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          value={form.email}
          onChange={handleChange}
          disabled={isPending}
        />
        {errors.email && (
          <span className={styles.errorMsg}>{errors.email}</span>
        )}
      </div>

      {/* ── Phone ─────────────────────────────────────── */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="phone">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={styles.input}
          value={form.phone}
          onChange={handleChange}
          disabled={isPending}
        />
      </div>

      {/* ── Company / Role row ───────────────────────── */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="company">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={styles.input}
            value={form.company}
            onChange={handleChange}
            disabled={isPending}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="role">
            Role / Title
          </label>
          <input
            id="role"
            name="role"
            type="text"
            autoComplete="organization-title"
            className={styles.input}
            value={form.role}
            onChange={handleChange}
            disabled={isPending}
          />
        </div>
      </div>

      {/* ── Status ───────────────────────────────────── */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="status">
          Status
        </label>
        <select
          id="status"
          name="status"
          className={styles.select}
          value={form.status}
          onChange={handleChange}
          disabled={isPending}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* ── Notes ────────────────────────────────────── */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="notes">
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          className={styles.textarea}
          value={form.notes}
          onChange={handleChange}
          disabled={isPending}
        />
      </div>

      {/* ── Submit error ─────────────────────────────── */}
      {submitError && (
        <p className={styles.submitError} role="alert">
          {submitError}
        </p>
      )}

      {/* ── Actions ──────────────────────────────────── */}
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.cancelButton}
          onClick={handleCancel}
          disabled={isPending}
        >
          Cancel
        </button>
        <button
          type="submit"
          className={styles.submitButton}
          disabled={isPending}
        >
          {isPending ? 'Saving…' : contact ? 'Save changes' : 'Create contact'}
        </button>
      </div>
    </form>
  );
}
