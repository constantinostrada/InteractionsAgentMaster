'use client';

import { useRouter } from 'next/navigation';
import { Contact, ContactFormData } from '@/types';
import { ContactForm } from '@/components/contacts/ContactForm';

interface EditContactClientProps {
  contact: Contact;
  onUpdate: (data: ContactFormData) => Promise<void>;
}

export function EditContactClient({ contact, onUpdate }: EditContactClientProps) {
  const router = useRouter();

  async function handleSubmit(data: ContactFormData) {
    await onUpdate(data);
    router.push(`/contacts/${contact.id}`);
    router.refresh();
  }

  return <ContactForm contact={contact} onSubmit={handleSubmit} />;
}
