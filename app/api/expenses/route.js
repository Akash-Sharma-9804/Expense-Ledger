import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Expense from '@/models/Expense';
import { getCurrentUser } from '@/lib/getUser';

export async function GET(request) {
  try {
    const user = getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(request.url);
    const month = searchParams.get('month');

    const query = month ? { userId: user.id, month } : { userId: user.id };
    const expenses = await Expense.find(query).sort({ date: -1, createdAt: -1 });

    return NextResponse.json({ expenses });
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
    const { month, date, title, category, type, amount } = body;

    if (!month || !title || !type || amount === undefined || amount === null) {
      return NextResponse.json(
        { error: 'month, title, type and amount are required' },
        { status: 400 }
      );
    }

    const expense = await Expense.create({
      userId: user.id,
      month,
      date: date ? new Date(date) : new Date(),
      title,
      category: category || 'Other',
      type,
      amount,
    });

    return NextResponse.json({ expense }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
