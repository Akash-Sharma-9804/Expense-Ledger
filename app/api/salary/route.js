import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Salary from '@/models/Salary';
import { getCurrentUser } from '@/lib/getUser';

export async function GET(request) {
  try {
    const user = getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(request.url);
    const month = searchParams.get('month');

    if (month) {
      const entry = await Salary.findOne({ userId: user.id, month });
      return NextResponse.json({ salary: entry });
    }

    const all = await Salary.find({ userId: user.id }).sort({ month: 1 });
    return NextResponse.json({ salaries: all });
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
    const { month, amount, note } = body;

    if (!month || amount === undefined || amount === null) {
      return NextResponse.json({ error: 'month and amount are required' }, { status: 400 });
    }

    const entry = await Salary.findOneAndUpdate(
      { userId: user.id, month },
      { userId: user.id, month, amount, note: note || '' },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({ salary: entry }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
