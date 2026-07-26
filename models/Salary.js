import mongoose from 'mongoose';

const SalarySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    month: { type: String, required: true }, // format: "2026-07"
    amount: { type: Number, required: true, min: 0 },
    note: { type: String, default: '' },
  },
  { timestamps: true }
);

SalarySchema.index({ userId: 1, month: 1 }, { unique: true });

export default mongoose.models.Salary || mongoose.model('Salary', SalarySchema);
