import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const updateSchema = z.object({
  title: z.string().optional(),
  slug: z.string().optional(),
  description: z.string().optional(),
  categoryId: z.string().optional(),
  price: z.number().optional(),
  currency: z.string().optional(),
  variants: z.array(z.unknown()).optional(),
  images: z.array(z.unknown()).optional(),
  inventory: z.number().optional(),
  metadata: z.record(z.unknown()).optional()
});

function serializeJson(value: unknown | undefined): string | null {
  if (value === undefined) return null;
  return JSON.stringify(value);
}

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
    const body = updateSchema.parse(await request.json());
    const product = await db.product.update({
      where: { id: params.id },
      data: {
        title: body.title,
        slug: body.slug,
        description: body.description,
        categoryId: body.categoryId,
        price: body.price,
        currency: body.currency,
        variants: serializeJson(body.variants),
        images: serializeJson(body.images),
        inventory: body.inventory,
        metadata: serializeJson(body.metadata)
      }
    });

    return NextResponse.json({
      success: true,
      data: {
        product: {
          ...product,
          variants: parseJson<unknown[]>(product.variants),
          images: parseJson<unknown[]>(product.images),
          metadata: parseJson<Record<string, unknown>>(product.metadata)
        }
      }
    });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Unable to update product' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.product.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, data: { id: params.id } });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Product not found' },
      { status: 404 }
    );
  }
}
