import mongoose from 'mongoose';

const ExpenseSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    month: { type: String, required: true }, // "2026-07"
    date: { type: Date, required: true, default: Date.now },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Rent/EMI',
        'Utilities',
        'Groceries',
        'Transport',
        'Subscriptions',
        'Health',
        'Dining',
        'Shopping',
        'Other',
      ],
      default: 'Other',
    },
    type: { type: String, enum: ['fixed', 'variable'], required: true },
    amount: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

ExpenseSchema.index({ userId: 1, month: 1 });

export default mongoose.models.Expense || mongoose.model('Expense', ExpenseSchema);
