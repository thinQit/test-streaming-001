import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const updateSchema = z.object({
  fullName: z.string().optional(),
  line1: z.string().optional(),
  line2: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional()
});

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const address = await db.address.findUnique({ where: { id: params.id } });
  if (!address) {
    return NextResponse.json(
      { success: false, error: 'Address not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: address });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = updateSchema.parse(await request.json());
    const address = await db.address.update({
      where: { id: params.id },
      data: body
    });
    return NextResponse.json({ success: true, data: address });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Unable to update address' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.address.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, data: { id: params.id } });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Address not found' },
      { status: 404 }
    );
  }
}
