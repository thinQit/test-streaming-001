import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const querySchema = z.object({
  userId: z.string().optional()
});

const orderSchema = z.object({
  userId: z.string().optional(),
  items: z.array(z.unknown()).optional(),
  total: z.number().optional(),
  currency: z.string().optional(),
  status: z.string().optional(),
  shippingAddress: z.record(z.unknown()).optional(),
  billingAddress: z.record(z.unknown()).optional(),
  paymentIntentId: z.string().optional()
});

function parseJson<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch (_error) {
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const { userId } = querySchema.parse(params);
    const orders = await db.order.findMany({
      where: userId ? { userId } : undefined,
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({
      success: true,
      data: orders.map((order) => ({
        ...order,
        items: parseJson<unknown[]>(order.items),
        shippingAddress: parseJson<Record<string, unknown>>(order.shippingAddress),
        billingAddress: parseJson<Record<string, unknown>>(order.billingAddress)
      }))
    });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Invalid query parameters' },
      { status: 400 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = orderSchema.parse(await request.json());
    const order = await db.order.create({
      data: {
        userId: body.userId,
        items: body.items ? JSON.stringify(body.items) : null,
        total: body.total,
        currency: body.currency,
        status: body.status ?? 'pending',
        shippingAddress: body.shippingAddress ? JSON.stringify(body.shippingAddress) : null,
        billingAddress: body.billingAddress ? JSON.stringify(body.billingAddress) : null,
        paymentIntentId: body.paymentIntentId
      }
    });

    return NextResponse.json({ success: true, data: order });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Invalid order payload' },
      { status: 400 }
    );
  }
}
