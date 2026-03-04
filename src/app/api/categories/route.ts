import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const categorySchema = z.object({
  name: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  order: z.number().optional()
});

export async function GET(_request: NextRequest) {
  const categories = await db.category.findMany({ orderBy: { order: 'asc' } });
  return NextResponse.json({ success: true, data: categories });
}

export async function POST(request: NextRequest) {
  try {
    const body = categorySchema.parse(await request.json());
    const category = await db.category.create({ data: body });
    return NextResponse.json({ success: true, data: category });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Invalid category payload' },
      { status: 400 }
    );
  }
}
