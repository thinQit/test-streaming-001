import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const schema = z.object({
  userId: z.string().optional(),
  fullName: z.string().optional(),
  line1: z.string().optional(),
  line2: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional()
});

export async function GET(_request: NextRequest) {
  const addresses = await db.address.findMany();
  return NextResponse.json({ success: true, data: addresses });
}

export async function POST(request: NextRequest) {
  try {
    const body = schema.parse(await request.json());
    const address = await db.address.create({ data: body });
    return NextResponse.json({ success: true, data: address });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Invalid address payload' },
      { status: 400 }
    );
  }
}
