import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';
import { hashPassword } from '@/lib/auth';

const updateSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  name: z.string().optional(),
  phone: z.string().optional(),
  roles: z.array(z.unknown()).optional(),
  addresses: z.array(z.unknown()).optional()
});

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
  const user = await db.user.findUnique({ where: { id: params.id } });
  if (!user) {
    return NextResponse.json(
      { success: false, error: 'User not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      roles: parseJson<unknown[]>(user.roles),
      addresses: parseJson<unknown[]>(user.addresses)
    }
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = updateSchema.parse(await request.json());
    const passwordHash = body.password ? await hashPassword(body.password) : undefined;

    const user = await db.user.update({
      where: { id: params.id },
      data: {
        email: body.email,
        passwordHash,
        name: body.name,
        phone: body.phone,
        roles: body.roles ? JSON.stringify(body.roles) : undefined,
        addresses: body.addresses ? JSON.stringify(body.addresses) : undefined
      }
    });

    return NextResponse.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        roles: parseJson<unknown[]>(user.roles),
        addresses: parseJson<unknown[]>(user.addresses)
      }
    });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Unable to update user' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.user.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, data: { id: params.id } });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'User not found' },
      { status: 404 }
    );
  }
}
