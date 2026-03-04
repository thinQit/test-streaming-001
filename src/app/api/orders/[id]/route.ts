import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const updateSchema = z.object({
  status: z.string().optional(),
  total: z.number().optional(),
  currency: z.string().optional()
});

function parseJson<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch (_error) {
    return null;
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const order = await db.order.findUnique({ where: { id: params.id } });
  if (!order) {
    return NextResponse.json(
      { success: false, error: 'Order not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: {
      ...order,
      items: parseJson<unknown[]>(order.items),
      shippingAddress: parseJson<Record<string, unknown>>(order.shippingAddress),
      billingAddress: parseJson<Record<string, unknown>>(order.billingAddress)
    }
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = updateSchema.parse(await request.json());
    const order = await db.order.update({
      where: { id: params.id },
      data: body
    });
    return NextResponse.json({ success: true, data: order });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Unable to update order' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.order.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, data: { id: params.id } });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Order not found' },
      { status: 404 }
    );
  }
}
