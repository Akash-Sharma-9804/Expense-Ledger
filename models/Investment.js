import mongoose from 'mongoose';

const InvestmentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    month: { type: String, required: true }, // "2026-07"
    date: { type: Date, required: true, default: Date.now },
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      required: true,
      enum: ['SIP/Mutual Fund', 'Stocks', 'Fixed Deposit', 'Gold', 'PPF/EPF', 'Crypto', 'Other'],
      default: 'Other',
    },
    amount: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

InvestmentSchema.index({ userId: 1, month: 1 });

export default mongoose.models.Investment || mongoose.model('Investment', InvestmentSchema);
