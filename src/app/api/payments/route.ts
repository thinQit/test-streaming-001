import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const schema = z.object({
  orderId: z.string().optional(),
  provider: z.string().optional(),
  status: z.string().optional(),
  amount: z.number().optional(),
  currency: z.string().optional()
});

export async function GET(_request: NextRequest) {
  const payments = await db.payment.findMany();
  return NextResponse.json({ success: true, data: payments });
}

export async function POST(request: NextRequest) {
  try {
    const body = schema.parse(await request.json());
    const payment = await db.payment.create({ data: body });
    return NextResponse.json({ success: true, data: payment });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Invalid payment payload' },
      { status: 400 }
    );
  }
}
