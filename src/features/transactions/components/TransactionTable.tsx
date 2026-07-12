import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowDownRight,
  ArrowUpRight,
  Landmark,
  Search,
  Wallet,
} from "lucide-react";

import { useTransactionStore } from "@/store/transactions";
import type { Transaction } from "@/types";

function Badge({
  children,
  color,
}: {
  children: ReactNode;
  color: string;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${color}`}>
      {children}
    </span>
  );
}

function TypeIcon({
  type,
}: {
  type: Transaction["type"];
}) {
  switch (type) {
    case "income":
      return <ArrowUpRight className="text-green-500" size={18} />;

    case "expense":
      return <ArrowDownRight className="text-red-500" size={18} />;

    case "investment":
      return <Landmark className="text-yellow-500" size={18} />;

    default:
      return <Wallet className="text-sky-500" size={18} />;
  }
}

export default function TransactionTable() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const transactions = useTransactionStore(
    (state) => state.transactions
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();

    return transactions.filter((t) => {
      return (
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.account.toLowerCase().includes(q)
      );
    });
  }, [transactions, search]);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900">
      <div className="flex flex-col gap-4 border-b border-zinc-800 p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">
            All Transactions
          </h2>

          <p className="text-zinc-400">
            Search, filter and inspect every transaction.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            size={18}
            className="absolute left-3 top-3 text-zinc-500"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 py-2 pl-10 pr-3 outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-zinc-800 text-zinc-500">
            <tr>
              <th className="p-4 text-left">Type</th>
              <th className="text-left">Title</th>
              <th className="text-left">Category</th>
              <th className="text-left">Account</th>
              <th className="text-left">Date</th>
              <th className="p-4 text-right">Amount</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((t) => (
              <tr
                key={t.id}
                onClick={() =>
                  navigate(`/transactions/${t.id}`)
                }
                className="cursor-pointer border-b border-zinc-800 transition hover:bg-zinc-800/40"
              >
                <td className="p-4">
                  <TypeIcon type={t.type} />
                </td>

                <td>
                  <div className="font-medium">
                    {t.title}
                  </div>

                  <div className="text-xs text-zinc-500">
                    #{t.id}
                  </div>
                </td>

                <td>
                  <Badge color="bg-zinc-800 text-zinc-300">
                    {t.category}
                  </Badge>
                </td>

                <td>
                  <Badge
                    color={
                      t.account === "SBI"
                        ? "bg-green-500/15 text-green-400"
                        : "bg-blue-500/15 text-blue-400"
                    }
                  >
                    {t.account}
                  </Badge>
                </td>

                <td className="text-zinc-400">
                  {t.date}
                </td>

                <td
                  className={`p-4 text-right font-semibold ${
                    t.type === "income"
                      ? "text-green-500"
                      : t.type === "expense"
                      ? "text-red-500"
                      : t.type === "investment"
                      ? "text-yellow-500"
                      : t.type === "loan-given"
                      ? "text-orange-500"
                      : "text-sky-500"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}₹
                  {t.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-800 p-5">
        <span className="text-sm text-zinc-500">
          Showing{" "}
          <span className="font-semibold text-white">
            {filtered.length}
          </span>{" "}
          transactions
        </span>

        <button
          onClick={() => navigate("/transactions/new")}
          className="rounded-lg bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          + New Transaction
        </button>
      </div>
    </div>
  );
}