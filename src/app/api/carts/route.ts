import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const schema = z.object({
  userId: z.string().optional(),
  items: z.array(z.unknown()).optional(),
  subtotal: z.number().optional(),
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

export async function GET(_request: NextRequest) {
  const carts = await db.cart.findMany({ orderBy: { updatedAt: 'desc' } });
  return NextResponse.json({
    success: true,
    data: carts.map((cart) => ({
      ...cart,
      items: parseJson<unknown[]>(cart.items)
    }))
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = schema.parse(await request.json());
    const cart = await db.cart.create({
      data: {
        userId: body.userId,
        items: body.items ? JSON.stringify(body.items) : null,
        subtotal: body.subtotal,
        currency: body.currency
      }
    });
    return NextResponse.json({
      success: true,
      data: { ...cart, items: parseJson<unknown[]>(cart.items) }
    });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Invalid cart payload' },
      { status: 400 }
    );
  }
}
