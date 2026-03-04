import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const schema = z.object({
  items: z.array(
    z.object({
      productId: z.string(),
      variantId: z.string().optional(),
      quantity: z.number().min(0)
    })
  )
});

function parseJson<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch (_error) {
    return null;
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = schema.parse(await request.json());
    const cart = await db.cart.update({
      where: { id: params.id },
      data: { items: JSON.stringify(body.items) }
    });
    return NextResponse.json({
      success: true,
      data: { ...cart, items: parseJson<unknown[]>(cart.items) }
    });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Unable to update cart items' },
      { status: 400 }
    );
  }
}
