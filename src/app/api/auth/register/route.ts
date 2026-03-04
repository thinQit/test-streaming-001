import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';
import { hashPassword, signToken } from '@/lib/auth';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string()
});

function parseJson<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch (_error) {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = schema.parse(await request.json());
    const existing = await db.user.findUnique({ where: { email: body.email } });

    if (existing) {
      return NextResponse.json(
        { success: false, error: 'Email already in use' },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(body.password);
    const user = await db.user.create({
      data: {
        email: body.email,
        name: body.name,
        passwordHash,
        roles: JSON.stringify(['customer'])
      }
    });

    const token = signToken({ sub: user.id, email: user.email });
    const safeUser = {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      roles: parseJson<unknown[]>(user.roles),
      addresses: parseJson<unknown[]>(user.addresses)
    };

    return NextResponse.json({ success: true, data: { user: safeUser, token } });
  } catch (_error) {
    return NextResponse.json(
      { success: false, error: 'Invalid registration payload' },
      { status: 400 }
    );
  }
}
