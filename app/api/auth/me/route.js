import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/getUser';

export async function GET() {
  const user = getCurrentUser();
  if (!user) return NextResponse.json({ user: null }, { status: 200 });
  return NextResponse.json({ user });
}
