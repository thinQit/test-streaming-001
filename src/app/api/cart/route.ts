import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const schema = z.object({
  userId: z.string().optional(),
  items: z.array(
    z.object({
      productId: z.string(),
      variantId: z.string().optional(),
      quantity: z.number().min(1)
    })
  ),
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

export async function POST(request: NextRequest) {
  try {
    const body = schema.parse(await request.json());
    let cartId: string | undefined;

    if (body.userId) {
      const existing = await db.cart.findFirst({ where: { userId: body.userId } });
      cartId = existing?.id;
    }

    const cart = cartId
      ? await db.cart.update({
          where: { id: cartId },
          data: {
            items: JSON.stringify(body.items),
            subtotal: body.subtotal,
            currency: body.currency
          }
        })
      : await db.cart.create({
          data: {
            userId: body.userId,
            items: JSON.stringify(body.items),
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
