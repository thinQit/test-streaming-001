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
  const cart = await db.cart.findUnique({ where: { id: params.id } });
  if (!cart) {
    return NextResponse.json(
      { success: false, error: 'Cart not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: { ...cart, items: parseJson<unknown[]>(cart.items) }
  });
}
