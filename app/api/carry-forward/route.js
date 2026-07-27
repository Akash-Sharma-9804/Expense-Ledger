import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Salary from '@/models/Salary';
import Expense from '@/models/Expense';
import { getCurrentUser } from '@/lib/getUser';

// Called by the dashboard right before loading a month. If that month has no
// salary yet, copies the most recent earlier month's salary into it. If it has
// no fixed expenses yet, copies the most recent earlier month's fixed expenses
// in as new (independently editable/deletable) entries for this month.
export async function POST(request) {
  try {
    const user = getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(request.url);
    const month = searchParams.get('month');
    if (!month) return NextResponse.json({ error: 'month is required' }, { status: 400 });

    let salaryCarried = false;
    let fixedCarried = 0;

    const existingSalary = await Salary.findOne({ userId: user.id, month });
    if (!existingSalary) {
      const prevSalary = await Salary.findOne({ userId: user.id, month: { $lt: month } }).sort({
        month: -1,
      });
      if (prevSalary) {
        await Salary.create({
          userId: user.id,
          month,
          amount: prevSalary.amount,
          note: prevSalary.note,
        });
        salaryCarried = true;
      }
    }

    const existingFixed = await Expense.findOne({ userId: user.id, month, type: 'fixed' });
    if (!existingFixed) {
      const prevMonthWithFixed = await Expense.findOne({
        userId: user.id,
        type: 'fixed',
        month: { $lt: month },
      }).sort({ month: -1 });

      if (prevMonthWithFixed) {
        const prevFixedExpenses = await Expense.find({
          userId: user.id,
          type: 'fixed',
          month: prevMonthWithFixed.month,
        });

        if (prevFixedExpenses.length) {
          await Expense.insertMany(
            prevFixedExpenses.map((e) => ({
              userId: user.id,
              month,
              date: new Date(),
              title: e.title,
              category: e.category,
              type: 'fixed',
              amount: e.amount,
            }))
          );
          fixedCarried = prevFixedExpenses.length;
        }
      }
    }

    return NextResponse.json({ salaryCarried, fixedCarried });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}