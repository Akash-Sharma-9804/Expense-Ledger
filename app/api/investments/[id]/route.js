import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Investment from '@/models/Investment';
import { getCurrentUser } from '@/lib/getUser';

export async function DELETE(request, { params }) {
  try {
    const user = getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

    await connectDB();
    await Investment.findOneAndDelete({ _id: params.id, userId: user.id });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
