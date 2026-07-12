import { TrendingUp, TrendingDown } from "lucide-react";

const summary = {
  income: 68000,
  expense: 24500,
  savings: 43500,
  savingsRate: 64,
  largestExpense: {
    category: "Food",
    amount: 8400,
  },
  highestIncome: {
    source: "Salary",
    amount: 45000,
  },
  cashFlow: 43500,
};

function Row({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-800 py-3">
      <span className="text-zinc-400">{title}</span>

      <span className="font-semibold">{value}</span>
    </div>
  );
}

export default function MonthlySummary() {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">

      <h2 className="text-3xl font-bold">
        Monthly Summary
      </h2>

      <p className="mb-6 text-zinc-500">
        July 2026
      </p>

      <Row
        title="Income"
        value={`₹${summary.income.toLocaleString()}`}
      />

      <Row
        title="Expense"
        value={`₹${summary.expense.toLocaleString()}`}
      />

      <Row
        title="Savings"
        value={`₹${summary.savings.toLocaleString()}`}
      />

      <div className="mt-8">

        <div className="mb-2 flex justify-between">

          <span>Savings Rate</span>

          <span className="font-semibold text-green-500">
            {summary.savingsRate}%
          </span>

        </div>

        <div className="h-3 rounded-full bg-zinc-800">

          <div
            className="h-3 rounded-full bg-green-500 transition-all duration-700"
            style={{
              width: `${summary.savingsRate}%`,
            }}
          />

        </div>

      </div>

      <div className="mt-8 space-y-5">

        <div className="flex items-center justify-between">

          <div>

            <div className="text-zinc-400">
              Largest Expense
            </div>

            <div className="font-semibold">
              {summary.largestExpense.category}
            </div>

          </div>

          <div className="font-bold">
            ₹{summary.largestExpense.amount.toLocaleString()}
          </div>

        </div>

        <div className="flex items-center justify-between">

          <div>

            <div className="text-zinc-400">
              Highest Income
            </div>

            <div className="font-semibold">
              {summary.highestIncome.source}
            </div>

          </div>

          <div className="font-bold text-green-500">
            ₹{summary.highestIncome.amount.toLocaleString()}
          </div>

        </div>

        <div className="flex items-center justify-between rounded-xl bg-zinc-950 p-4">

          <div className="flex items-center gap-2 text-green-500">

            <TrendingUp size={18} />

            Net Cash Flow

          </div>

          <div className="text-xl font-bold text-green-500">
            +₹{summary.cashFlow.toLocaleString()}
          </div>

        </div>

      </div>

      <div className="mt-8 grid gap-4">

        <div className="rounded-xl border border-green-600/20 bg-green-600/10 p-4">

          <div className="flex items-center gap-2 text-green-500 font-semibold">

            <TrendingUp size={18} />

            Good

          </div>

          <p className="mt-2 text-sm text-zinc-300">
            You're saving 64% of your income.
            Excellent financial discipline.
          </p>

        </div>

        <div className="rounded-xl border border-red-600/20 bg-red-600/10 p-4">

          <div className="flex items-center gap-2 text-red-500 font-semibold">

            <TrendingDown size={18} />

            Watch

          </div>

          <p className="mt-2 text-sm text-zinc-300">
            Food spending is 18% higher than
            your average.
          </p>

        </div>

      </div>

    </div>
  );
}