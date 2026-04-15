import { NextRequest, NextResponse } from 'next/server';
import { getContacts, createContact } from '@/lib/contacts';
import { ContactFormData } from '@/types';
import { isValidEmail, isNotEmpty } from '@/utils/validation';

export function GET() {
  const contacts = getContacts();
  return NextResponse.json(contacts);
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();

    const errors: Record<string, string> = {};
    if (!isNotEmpty(body.name ?? '')) errors.name = 'Name is required.';
    if (!isNotEmpty(body.email ?? ''))
      errors.email = 'Email is required.';
    else if (!isValidEmail(body.email)) errors.email = 'Invalid email address.';
    if (!isNotEmpty(body.company ?? ''))
      errors.company = 'Company is required.';
    if (!isNotEmpty(body.phone ?? '')) errors.phone = 'Phone is required.';

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ errors }, { status: 422 });
    }

    const contact = createContact({
      name: body.name.trim(),
      email: body.email.trim(),
      company: body.company.trim(),
      phone: body.phone.trim(),
    });

    return NextResponse.json(contact, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
