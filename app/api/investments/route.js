import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Investment from '@/models/Investment';
import { getCurrentUser } from '@/lib/getUser';

export async function GET(request) {
  try {
    const user = getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(request.url);
    const month = searchParams.get('month');

    const query = month ? { userId: user.id, month } : { userId: user.id };
    const investments = await Investment.find(query).sort({ date: -1, createdAt: -1 });

    return NextResponse.json({ investments });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

    await connectDB();
    const body = await request.json();
    const { month, date, title, type, amount } = body;

    if (!month || !title || amount === undefined || amount === null) {
      return NextResponse.json(
        { error: 'month, title and amount are required' },
        { status: 400 }
      );
    }

    const investment = await Investment.create({
      userId: user.id,
      month,
      date: date ? new Date(date) : new Date(),
      title,
      type: type || 'Other',
      amount,
    });

    return NextResponse.json({ investment }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
