import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import db from '@/lib/db';
import { signToken, verifyPassword } from '@/lib/auth';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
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
    const user = await db.user.findUnique({ where: { email: body.email } });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    const valid = await verifyPassword(body.password, user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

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
      { success: false, error: 'Invalid login payload' },
      { status: 400 }
    );
  }
}
