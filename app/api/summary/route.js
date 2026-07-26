import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Salary from '@/models/Salary';
import Expense from '@/models/Expense';
import Investment from '@/models/Investment';
import { getCurrentUser } from '@/lib/getUser';

function monthKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export async function GET(request) {
  try {
    const user = getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(request.url);
    const month = searchParams.get('month') || monthKey(new Date());
    const goalsParam = searchParams.get('goals');
    const goals = goalsParam
      ? goalsParam.split(',').map((g) => Number(g.trim())).filter((n) => !Number.isNaN(n))
      : [50000, 100000];

    const [salaryEntry, expenses, investments] = await Promise.all([
      Salary.findOne({ userId: user.id, month }),
      Expense.find({ userId: user.id, month }),
      Investment.find({ userId: user.id, month }),
    ]);

    const salary = salaryEntry?.amount || 0;
    const fixedTotal = expenses.filter((e) => e.type === 'fixed').reduce((s, e) => s + e.amount, 0);
    const variableTotal = expenses
      .filter((e) => e.type === 'variable')
      .reduce((s, e) => s + e.amount, 0);
    const investmentTotal = investments.reduce((s, i) => s + i.amount, 0);
    const savings = salary - fixedTotal - variableTotal - investmentTotal;

    const byCategory = {};
    expenses.forEach((e) => {
      byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
    });

    const [allSalaries, allExpenses, allInvestments] = await Promise.all([
      Salary.find({ userId: user.id }),
      Expense.find({ userId: user.id }),
      Investment.find({ userId: user.id }),
    ]);

    const months = new Set([
      ...allSalaries.map((s) => s.month),
      ...allExpenses.map((e) => e.month),
      ...allInvestments.map((i) => i.month),
    ]);

    const history = Array.from(months)
      .sort()
      .map((m) => {
        const sal = allSalaries.find((s) => s.month === m)?.amount || 0;
        const fixed = allExpenses
          .filter((e) => e.month === m && e.type === 'fixed')
          .reduce((s, e) => s + e.amount, 0);
        const variable = allExpenses
          .filter((e) => e.month === m && e.type === 'variable')
          .reduce((s, e) => s + e.amount, 0);
        const inv = allInvestments.filter((i) => i.month === m).reduce((s, i) => s + i.amount, 0);
        return { month: m, salary: sal, fixed, variable, investment: inv, savings: sal - fixed - variable - inv };
      });

    const recent = history.slice(-6);
    const avgSavings =
      recent.length > 0 ? recent.reduce((s, h) => s + h.savings, 0) / recent.length : savings;

    const sixMonthProjection = Math.round(avgSavings * 6);
    const twelveMonthProjection = Math.round(avgSavings * 12);

    const goalProjections = goals.map((goal) => ({
      goal,
      monthsNeeded: avgSavings > 0 ? Math.ceil(goal / avgSavings) : null,
    }));

    return NextResponse.json({
      month,
      salary,
      fixedTotal,
      variableTotal,
      investmentTotal,
      savings,
      byCategory,
      history,
      avgSavings: Math.round(avgSavings),
      sixMonthProjection,
      twelveMonthProjection,
      goalProjections,
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
