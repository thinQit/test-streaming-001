import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const updateSchema = z.object({
  status: z.string().optional(),
  provider: z.string().optional(),
  amount: z.number().optional(),
  currency: z.string().optional()
});

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const payment = await db.payment.findUnique({ where: { id: params.id } });
  if (!payment) {
    return NextResponse.json(
      { success: false, error: 'Payment not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: payment });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = updateSchema.parse(await request.json());
    const payment = await db.payment.update({
      where: { id: params.id },
      data: body
    });
    return NextResponse.json({ success: true, data: payment });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Unable to update payment' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.payment.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, data: { id: params.id } });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Payment not found' },
      { status: 404 }
    );
  }
}
