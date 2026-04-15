import { NextRequest, NextResponse } from 'next/server';
import {
  getContactById,
  updateContact,
  deleteContact,
} from '@/lib/contacts';
import { ContactFormData } from '@/types';
import { isValidEmail, isNotEmpty } from '@/utils/validation';

interface RouteParams {
  params: { id: string };
}

export function GET(_request: NextRequest, { params }: RouteParams) {
  const contact = getContactById(params.id);
  if (!contact) {
    return NextResponse.json({ error: 'Contact not found.' }, { status: 404 });
  }
  return NextResponse.json(contact);
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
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

    const updated = updateContact(params.id, {
      name: body.name.trim(),
      email: body.email.trim(),
      company: body.company.trim(),
      phone: body.phone.trim(),
    });

    if (!updated) {
      return NextResponse.json({ error: 'Contact not found.' }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}

export function DELETE(_request: NextRequest, { params }: RouteParams) {
  const deleted = deleteContact(params.id);
  if (!deleted) {
    return NextResponse.json({ error: 'Contact not found.' }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
