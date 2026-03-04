import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const querySchema = z.object({
  query: z.string().optional(),
  category: z.string().optional(),
  color: z.string().optional(),
  priceMin: z.coerce.number().optional(),
  priceMax: z.coerce.number().optional(),
  page: z.coerce.number().default(1),
  pageSize: z.coerce.number().default(12)
});

const productSchema = z.object({
  title: z.string(),
  slug: z.string().optional(),
  description: z.string().optional(),
  categoryId: z.string().optional(),
  variants: z.array(z.unknown()).optional(),
  price: z.number(),
  currency: z.string(),
  images: z.array(z.unknown()).optional(),
  inventory: z.number().optional(),
  metadata: z.record(z.unknown()).optional()
});

function parseJson<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch (_error) {
    return null;
  }
}

function serializeJson(value: unknown | undefined): string | null {
  if (value === undefined) return null;
  return JSON.stringify(value);
}

function mapProduct(product: {
  id: string;
  title: string | null;
  slug: string | null;
  description: string | null;
  categoryId: string | null;
  variants: string | null;
  price: number | null;
  currency: string | null;
  images: string | null;
  inventory: number | null;
  metadata: string | null;
}) {
  return {
    ...product,
    variants: parseJson<unknown[]>(product.variants),
    images: parseJson<unknown[]>(product.images),
    metadata: parseJson<Record<string, unknown>>(product.metadata)
  };
}

export async function GET(request: NextRequest) {
  try {
    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const { page, pageSize, query, category, color, priceMin, priceMax } =
      querySchema.parse(params);

    const where: {
      title?: { contains: string; mode: 'insensitive' };
      description?: { contains: string; mode: 'insensitive' };
      categoryId?: string;
      variants?: { contains: string; mode: 'insensitive' };
      price?: { gte?: number; lte?: number };
    } = {};

    if (query) {
      where.title = { contains: query, mode: 'insensitive' };
      where.description = { contains: query, mode: 'insensitive' };
    }

    if (category) {
      const categoryMatch = await db.category.findFirst({
        where: { OR: [{ id: category }, { slug: category }] }
      });
      if (categoryMatch) {
        where.categoryId = categoryMatch.id;
      }
    }

    if (color) {
      where.variants = { contains: color, mode: 'insensitive' };
    }

    if (priceMin !== undefined || priceMax !== undefined) {
      where.price = {
        gte: priceMin,
        lte: priceMax
      };
    }

    const [items, total] = await Promise.all([
      db.product.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize
      }),
      db.product.count({ where })
    ]);

    return NextResponse.json({
      success: true,
      data: {
        items: items.map(mapProduct),
        total,
        page,
        pageSize
      }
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
    const body = productSchema.parse(await request.json());
    const product = await db.product.create({
      data: {
        title: body.title,
        slug: body.slug,
        description: body.description,
        categoryId: body.categoryId,
        variants: serializeJson(body.variants),
        price: body.price,
        currency: body.currency,
        images: serializeJson(body.images),
        inventory: body.inventory,
        metadata: serializeJson(body.metadata)
      }
    });

    return NextResponse.json({ success: true, data: mapProduct(product) });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Invalid product payload' },
      { status: 400 }
    );
  }
}
