import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Expense from '@/models/Expense';
import { getCurrentUser } from '@/lib/getUser';

export async function PATCH(request, { params }) {
  try {
    const user = getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

    await connectDB();
    const body = await request.json();
    const update = {};
    if (body.title !== undefined) update.title = body.title;
    if (body.category !== undefined) update.category = body.category;
    if (body.amount !== undefined) update.amount = body.amount;

    const expense = await Expense.findOneAndUpdate(
      { _id: params.id, userId: user.id },
      update,
      { new: true, runValidators: true }
    );

    if (!expense) return NextResponse.json({ error: 'Expense not found' }, { status: 404 });
    return NextResponse.json({ expense });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const user = getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

    await connectDB();
    await Expense.findOneAndDelete({ _id: params.id, userId: user.id });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}