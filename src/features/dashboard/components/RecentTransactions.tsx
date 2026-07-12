import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const transactions = [
  {
    title: "Amazon",
    category: "Shopping",
    amount: "-₹1,290",
    time: "Today • 10:32 AM",
    expense: true,
  },
  {
    title: "Salary",
    category: "Income",
    amount: "+₹45,000",
    time: "Today • 9:00 AM",
    expense: false,
  },
  {
    title: "Swiggy",
    category: "Food",
    amount: "-₹320",
    time: "Yesterday • 8:45 PM",
    expense: true,
  },
  {
    title: "Friend Repaid",
    category: "Loan Return",
    amount: "+₹1,000",
    time: "Yesterday • 6:15 PM",
    expense: false,
  },
  {
    title: "Petrol",
    category: "Transport",
    amount: "-₹1,500",
    time: "This Week",
    expense: true,
  },
];

export default function RecentTransactions() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-xl font-semibold">
            Activity Timeline
          </h2>

          <p className="text-sm text-zinc-500">
            Today • Yesterday • This Week
          </p>

        </div>

        <button className="rounded-lg bg-white px-4 py-2 font-medium text-black transition hover:bg-zinc-200">
          + New Transaction
        </button>

      </div>

      <div className="space-y-4">

        {transactions.map((transaction) => (

          <div
            key={`${transaction.title}-${transaction.time}`}
            className="flex items-center justify-between rounded-xl border border-zinc-800 p-4 transition hover:border-zinc-700"
          >

            <div className="flex items-center gap-4">

              <div
                className={`rounded-full p-3 ${
                  transaction.expense
                    ? "bg-red-500/15 text-red-500"
                    : "bg-green-500/15 text-green-500"
                }`}
              >
                {transaction.expense ? (
                  <ArrowDownRight size={18} />
                ) : (
                  <ArrowUpRight size={18} />
                )}
              </div>

              <div>

                <div className="font-medium">
                  {transaction.title}
                </div>

                <div className="mt-1 flex items-center gap-2">

                  <span className="rounded-full bg-zinc-800 px-2 py-1 text-xs text-zinc-400">
                    {transaction.category}
                  </span>

                  <span className="text-xs text-zinc-500">
                    {transaction.time}
                  </span>

                </div>

              </div>

            </div>

            <div
              className={`text-lg font-semibold ${
                transaction.expense
                  ? "text-red-400"
                  : "text-green-400"
              }`}
            >
              {transaction.amount}
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}