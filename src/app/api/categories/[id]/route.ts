import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';

const updateSchema = z.object({
  name: z.string().optional(),
  slug: z.string().optional(),
  description: z.string().optional(),
  order: z.number().optional()
});

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const category = await db.category.findFirst({
    where: { OR: [{ id: params.id }, { slug: params.id }] }
  });

  if (!category) {
    return NextResponse.json(
      { success: false, error: 'Category not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: category });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = updateSchema.parse(await request.json());
    const category = await db.category.update({
      where: { id: params.id },
      data: body
    });
    return NextResponse.json({ success: true, data: category });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Unable to update category' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.category.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, data: { id: params.id } });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Category not found' },
      { status: 404 }
    );
  }
}
