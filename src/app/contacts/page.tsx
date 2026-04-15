import type { Metadata } from 'next';
import { getContacts } from '@/lib/contacts';
import { ContactsView } from '@/components/Contacts/ContactsView';

export const metadata: Metadata = {
  title: 'Contacts | InteractionsAgentMaster',
  description: 'Manage your contacts — add, edit and remove entries.',
};

export default function ContactsPage() {
  const contacts = getContacts();

  return <ContactsView initialContacts={contacts} />;
}
