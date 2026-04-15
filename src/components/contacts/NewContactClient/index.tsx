'use client';

import { useRouter } from 'next/navigation';
import { ContactFormData } from '@/types';
import { ContactForm } from '@/components/contacts/ContactForm';

interface NewContactClientProps {
  onCreate: (data: ContactFormData) => Promise<void>;
}

export function NewContactClient({ onCreate }: NewContactClientProps) {
  const router = useRouter();

  async function handleSubmit(data: ContactFormData) {
    await onCreate(data);
    // redirect happens server-side; on error the form surfaces it
  }

  return <ContactForm onSubmit={handleSubmit} />;
}
