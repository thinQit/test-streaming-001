import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const schema = z.object({
  cartId: z.string(),
  shippingAddress: z.record(z.unknown()),
  billingAddress: z.record(z.unknown()),
  shippingMethod: z.string(),
  paymentMethodToken: z.string()
});

export async function POST(request: NextRequest) {
  try {
    const body = schema.parse(await request.json());
    const cart = await db.cart.findUnique({ where: { id: body.cartId } });

    if (!cart) {
      return NextResponse.json(
        { success: false, error: 'Cart not found' },
        { status: 404 }
      );
    }

    const order = await db.order.create({
      data: {
        userId: cart.userId,
        items: cart.items,
        total: cart.subtotal ?? 0,
        currency: cart.currency ?? 'USD',
        status: 'pending',
        shippingAddress: JSON.stringify(body.shippingAddress),
        billingAddress: JSON.stringify(body.billingAddress),
        paymentIntentId: body.paymentMethodToken
      }
    });

    await db.payment.create({
      data: {
        orderId: order.id,
        provider: 'stripe',
        status: 'pending',
        amount: order.total ?? 0,
        currency: order.currency ?? 'USD'
      }
    });

    return NextResponse.json({
      success: true,
      data: { orderId: order.id, paymentConfirmation: 'pending' }
    });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Unable to initiate checkout' },
      { status: 400 }
    );
  }
}
