import { Link } from "react-router-dom";
import { HandCoins, Plus } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { useTransactionStore } from "@/store/transactions";

export function ReceivablesPage() {
  const transactions = useTransactionStore(
    (state) => state.transactions
  );

  const receivables = transactions.filter(
    (transaction) => transaction.type === "loan-given"
  );

  const total = receivables.reduce(
    (sum, transaction) => sum + transaction.amount,
    0
  );

  return (
    <>
      <PageHeader title="Receivables" />

      <div className="space-y-8 p-6">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-4xl font-bold">
              ₹{total.toLocaleString()}
            </h2>

            <p className="text-zinc-400">
              Total Money You Should Receive
            </p>
          </div>

          <button
            className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-black opacity-60 cursor-not-allowed"
            disabled
          >
            <Plus size={18} />
            Loan Given = New Transaction
          </button>

        </div>

        {receivables.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-700 p-10 text-center text-zinc-500">
            No loan given transactions found.
            <br />
            Add a transaction with
            <span className="font-semibold text-white">
              {" "}
              Type = Loan Given
            </span>
            .
          </div>
        ) : (
          <div className="grid gap-5">

            {receivables.map((transaction) => (

              <Link
                key={transaction.id}
                to={`/transactions/${transaction.id}`}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-zinc-600 hover:bg-zinc-800"
              >

                <div className="flex items-center justify-between">

                  <div>

                    <h2 className="text-2xl font-semibold">
                      {transaction.person ?? transaction.title}
                    </h2>

                    <p className="mt-1 text-zinc-400">
                      {transaction.date}
                    </p>

                    <p className="mt-3 text-sm text-zinc-500">
                      {transaction.notes || "No Notes"}
                    </p>

                  </div>

                  <div className="text-right">

                    <HandCoins
                      className="ml-auto mb-3 text-green-500"
                      size={28}
                    />

                    <h2 className="text-3xl font-bold text-green-500">
                      ₹{transaction.amount.toLocaleString()}
                    </h2>

                    <span
                      className={`rounded-full px-3 py-1 text-sm ${
                        transaction.status === "Paid"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {transaction.status ?? "Pending"}
                    </span>

                  </div>

                </div>

              </Link>

            ))}

          </div>
        )}

      </div>
    </>
  );
}