'use client';

import { useState, useCallback } from 'react';
import { Contact, ContactFormData } from '@/types';
import { Button } from '@/components/ui/Button';
import { ContactsTable } from '@/components/Contacts/ContactsTable';
import { ContactModal } from '@/components/Contacts/ContactModal';
import { ConfirmDialog } from '@/components/Contacts/ConfirmDialog';
import styles from './ContactsView.module.css';

interface ContactsViewProps {
  initialContacts: Contact[];
}

export function ContactsView({ initialContacts }: ContactsViewProps) {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  // Confirm-delete state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingContact, setDeletingContact] = useState<Contact | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // ── Open / close helpers ────────────────────────────────────────────────

  function openNewModal() {
    setEditingContact(null);
    setModalOpen(true);
  }

  function openEditModal(contact: Contact) {
    setEditingContact(contact);
    setModalOpen(true);
  }

  function openDeleteConfirm(contact: Contact) {
    setDeletingContact(contact);
    setDeleteError(null);
    setConfirmOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
  }

  function closeConfirm() {
    setConfirmOpen(false);
  }

  // ── CRUD handlers ────────────────────────────────────────────────────────

  const handleSave = useCallback(
    async (data: ContactFormData) => {
      if (editingContact) {
        // PUT
        const res = await fetch(`/api/contacts/${editingContact.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          const body = await res.json();
          throw new Error(body?.error ?? 'Failed to update contact.');
        }
        const updated: Contact = await res.json();
        setContacts((prev) =>
          prev.map((c) => (c.id === updated.id ? updated : c))
        );
      } else {
        // POST
        const res = await fetch('/api/contacts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          const body = await res.json();
          throw new Error(body?.error ?? 'Failed to create contact.');
        }
        const created: Contact = await res.json();
        setContacts((prev) => [created, ...prev]);
      }
    },
    [editingContact]
  );

  async function handleDeleteConfirm() {
    if (!deletingContact) return;
    setDeleteError(null);

    const res = await fetch(`/api/contacts/${deletingContact.id}`, {
      method: 'DELETE',
    });

    if (!res.ok && res.status !== 204) {
      setDeleteError('Failed to delete contact. Please try again.');
      return;
    }

    setContacts((prev) => prev.filter((c) => c.id !== deletingContact.id));
    setConfirmOpen(false);
    setDeletingContact(null);
  }

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div className={styles.container}>
      {/* Page header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.heading}>Contacts</h1>
          <p className={styles.subheading}>
            {contacts.length === 0
              ? 'No contacts yet.'
              : `${contacts.length} contact${contacts.length === 1 ? '' : 's'}`}
          </p>
        </div>
        <Button variant="primary" size="medium" onClick={openNewModal}>
          + New Contact
        </Button>
      </div>

      {/* Table */}
      <ContactsTable
        contacts={contacts}
        onEdit={openEditModal}
        onDelete={openDeleteConfirm}
      />

      {/* Delete error toast (simple inline) */}
      {deleteError && (
        <p className={styles.deleteError} role="alert">
          {deleteError}
        </p>
      )}

      {/* Add / Edit modal */}
      <ContactModal
        open={modalOpen}
        contact={editingContact}
        onClose={closeModal}
        onSave={handleSave}
      />

      {/* Delete confirmation */}
      <ConfirmDialog
        open={confirmOpen}
        title="Delete Contact"
        message={
          deletingContact
            ? `Are you sure you want to delete "${deletingContact.name}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={closeConfirm}
      />
    </div>
  );
}
