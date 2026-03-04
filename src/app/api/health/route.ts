import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(_request: NextRequest) {
  let dbStatus: 'ok' | 'down' = 'ok';

  try {
    await db.$queryRaw`SELECT 1`;
  } catch (_error) {
    dbStatus = 'down';
  }

  return NextResponse.json({
    success: true,
    data: {
      status: 'ok',
      uptime: process.uptime(),
      dependencies: { db: dbStatus, storage: 'ok' }
    }
  });
}
