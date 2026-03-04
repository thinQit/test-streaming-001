import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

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
  const orders = await db.order.findMany({
    where: { userId: params.id },
    orderBy: { createdAt: 'desc' }
  });

  return NextResponse.json({
    success: true,
    data: {
      orders: orders.map((order) => ({
        ...order,
        items: parseJson<unknown[]>(order.items),
        shippingAddress: parseJson<Record<string, unknown>>(order.shippingAddress),
        billingAddress: parseJson<Record<string, unknown>>(order.billingAddress)
      }))
    }
  });
}
