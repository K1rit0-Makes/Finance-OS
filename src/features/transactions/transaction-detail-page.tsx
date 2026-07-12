import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { PageHeader } from "@/components/layout/page-header";
import { useTransactionStore } from "@/store/transactions";

export function TransactionDetailPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const transaction = useTransactionStore((state) =>
    state.getTransaction(id!)
  );

  const updateLoanPayment = useTransactionStore(
    (state) => state.updateLoanPayment
  );

  const markLoanCompleted = useTransactionStore(
    (state) => state.markLoanCompleted
  );

  const [payment, setPayment] = useState(0);

  if (!transaction) {
    return (
      <>
        <PageHeader title="Transaction Not Found" />

        <div className="p-6">
          Transaction not found.
        </div>
      </>
    );
  }

  const paid = transaction.paidAmount ?? 0;

  const remaining =
    transaction.amount - paid;

  return (
    <>
      <PageHeader title="Transaction Detail" />

      <div className="mx-auto max-w-3xl space-y-6 p-6">

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">

          <h2 className="mb-6 text-3xl font-bold">
            {transaction.person ?? transaction.title}
          </h2>

          <div className="grid gap-4">

            <div className="flex justify-between">

              <span>Original Amount</span>

              <span className="font-semibold">
                ₹{transaction.amount.toLocaleString()}
              </span>

            </div>

            <div className="flex justify-between">

              <span>Already Paid</span>

              <span className="font-semibold text-green-400">
                ₹{paid.toLocaleString()}
              </span>

            </div>

            <div className="flex justify-between">

              <span>Remaining</span>

              <span className="font-semibold text-yellow-400">
                ₹{remaining.toLocaleString()}
              </span>

            </div>

            <div className="flex justify-between">

              <span>Status</span>

              <span>

                {transaction.status ?? "Pending"}

              </span>

            </div>

            <div className="flex justify-between">

              <span>Date</span>

              <span>

                {transaction.date}

              </span>

            </div>

            <div>

              <div className="mb-2">

                Notes

              </div>

              <div className="rounded bg-zinc-950 p-3">

                {transaction.notes || "-"}

              </div>

            </div>

          </div>

        </div>

        {transaction.type === "loan-given" && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 space-y-5">

            <h3 className="text-xl font-semibold">
              Record Payment
            </h3>

            <input
              type="number"
              placeholder="Amount Received"
              value={payment}
              onChange={(e) =>
                setPayment(Number(e.target.value))
              }
              className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
            />

            <div className="flex gap-4">

              <button
                onClick={() => {

                  if (payment <= 0) return;

                  updateLoanPayment(
                    transaction.id,
                    payment
                  );

                  setPayment(0);

                }}
                className="rounded bg-green-500 px-5 py-3 font-semibold"
              >
                Record Payment
              </button>

              <button
                onClick={() =>
                  markLoanCompleted(transaction.id)
                }
                className="rounded bg-blue-500 px-5 py-3 font-semibold"
              >
                Mark Fully Paid
              </button>

              <button
                onClick={() =>
                  navigate(
                    `/transactions/${transaction.id}/edit`
                  )
                }
                className="rounded bg-white px-5 py-3 font-semibold text-black"
              >
                Edit Transaction
              </button>

            </div>

          </div>
        )}

      </div>
    </>
  );
}