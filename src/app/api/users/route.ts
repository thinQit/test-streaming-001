import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';
import { hashPassword } from '@/lib/auth';

const querySchema = z.object({
  page: z.coerce.number().default(1),
  pageSize: z.coerce.number().default(20)
});

const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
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

export async function GET(request: NextRequest) {
  try {
    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const { page, pageSize } = querySchema.parse(params);

    const [items, total] = await Promise.all([
      db.user.findMany({
        skip: (page - 1) * pageSize,
        take: pageSize
      }),
      db.user.count()
    ]);

    const users = items.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      roles: parseJson<unknown[]>(user.roles),
      addresses: parseJson<unknown[]>(user.addresses)
    }));

    return NextResponse.json({
      success: true,
      data: { items: users, total, page, pageSize }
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
    const body = userSchema.parse(await request.json());
    const passwordHash = await hashPassword(body.password);
    const user = await db.user.create({
      data: {
        email: body.email,
        passwordHash,
        name: body.name,
        phone: body.phone,
        roles: body.roles ? JSON.stringify(body.roles) : null,
        addresses: body.addresses ? JSON.stringify(body.addresses) : null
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
      { success: false, error: 'Invalid user payload' },
      { status: 400 }
    );
  }
}
