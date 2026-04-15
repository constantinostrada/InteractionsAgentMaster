'use client';

import { useEffect, useRef, useState } from 'react';
import { Contact, ContactFormData, ContactValidationErrors } from '@/types';
import { Button } from '@/components/ui/Button';
import { isValidEmail, isNotEmpty } from '@/utils/validation';
import styles from './ContactModal.module.css';

interface ContactModalProps {
  open: boolean;
  contact?: Contact | null;
  onClose: () => void;
  onSave: (data: ContactFormData) => Promise<void>;
}

const emptyForm: ContactFormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
};

function validate(data: ContactFormData): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  if (!isNotEmpty(data.name)) errors.name = 'Name is required.';
  if (!isNotEmpty(data.email)) errors.email = 'Email is required.';
  else if (!isValidEmail(data.email)) errors.email = 'Enter a valid email address.';
  if (!isNotEmpty(data.company)) errors.company = 'Company is required.';
  if (!isNotEmpty(data.phone)) errors.phone = 'Phone is required.';
  return errors;
}

export function ContactModal({ open, contact, onClose, onSave }: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const isEditing = Boolean(contact);

  // Sync form state when modal opens / contact changes
  useEffect(() => {
    if (open) {
      setForm(
        contact
          ? { name: contact.name, email: contact.email, company: contact.company, phone: contact.phone }
          : emptyForm
      );
      setErrors({});
      setServerError(null);
      setSaving(false);
    }
  }, [open, contact]);

  // Manage native <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      dialog.showModal();
      // Delay focus so the dialog animation completes
      setTimeout(() => firstInputRef.current?.focus(), 50);
    } else {
      dialog.close();
    }
  }, [open]);

  function handleBackdropClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) onClose();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name as keyof ContactValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Failed to save contact. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClick={handleBackdropClick}
      onCancel={onClose}
      aria-labelledby="contact-modal-title"
    >
      <div className={styles.panel}>
        {/* Header */}
        <div className={styles.header}>
          <h2 id="contact-modal-title" className={styles.title}>
            {isEditing ? 'Edit Contact' : 'New Contact'}
          </h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close modal"
            type="button"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className={styles.form}>
          {serverError && (
            <div className={styles.serverError} role="alert">
              {serverError}
            </div>
          )}

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="contact-name" className={styles.label}>
                Full Name <span className={styles.required}>*</span>
              </label>
              <input
                ref={firstInputRef}
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Alice Johnson"
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                autoComplete="name"
                maxLength={100}
              />
              {errors.name && (
                <span className={styles.errorMsg} role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email" className={styles.label}>
                Email <span className={styles.required}>*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="alice@example.com"
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                autoComplete="email"
                maxLength={254}
              />
              {errors.email && (
                <span className={styles.errorMsg} role="alert">
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="contact-company" className={styles.label}>
                Company <span className={styles.required}>*</span>
              </label>
              <input
                id="contact-company"
                name="company"
                type="text"
                value={form.company}
                onChange={handleChange}
                placeholder="Acme Corp"
                className={`${styles.input} ${errors.company ? styles.inputError : ''}`}
                autoComplete="organization"
                maxLength={100}
              />
              {errors.company && (
                <span className={styles.errorMsg} role="alert">
                  {errors.company}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-phone" className={styles.label}>
                Phone <span className={styles.required}>*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                autoComplete="tel"
                maxLength={30}
              />
              {errors.phone && (
                <span className={styles.errorMsg} role="alert">
                  {errors.phone}
                </span>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className={styles.footer}>
            <Button type="button" variant="outline" size="medium" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="medium" loading={saving}>
              {isEditing ? 'Save Changes' : 'Add Contact'}
            </Button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
