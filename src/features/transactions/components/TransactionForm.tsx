import { useState } from "react";
import type { Transaction } from "@/types";

interface Props {
  initial?: Transaction;
  onSubmit: (transaction: Transaction) => void;
}

export default function TransactionForm({
  initial,
  onSubmit,
}: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [person, setPerson] = useState(initial?.person ?? "");
  const [amount, setAmount] = useState(initial?.amount ?? 0);

  const [type, setType] = useState<Transaction["type"]>(
    initial?.type ?? "expense"
  );

  const [category, setCategory] = useState(
    initial?.category ?? ""
  );

  const [account, setAccount] = useState(
    initial?.account ?? "SBI"
  );

  const [notes, setNotes] = useState(
    initial?.notes ?? ""
  );

  const [date, setDate] = useState(
    initial?.date ??
      new Date().toISOString().slice(0, 10)
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    onSubmit({
      id: initial?.id ?? crypto.randomUUID(),

      title,

      person:
        type === "loan-given"
          ? person
          : undefined,

      amount: Number(amount),

      type,

      category,

      account,

      notes,

      date,

      paidAmount:
        initial?.paidAmount ?? 0,

      status:
        initial?.status ??
        (type === "loan-given"
          ? "Pending"
          : undefined),

      completedAt:
        initial?.completedAt,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6"
    >
      <input
        className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
        placeholder="Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        type="number"
        className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
        placeholder="Amount"
        value={amount}
        onChange={(e) =>
          setAmount(Number(e.target.value))
        }
      />

      <select
        className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
        value={type}
        onChange={(e) =>
          setType(
            e.target.value as Transaction["type"]
          )
        }
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
        <option value="investment">Investment</option>
        <option value="loan-given">Loan Given</option>
        <option value="loan-taken">Loan Taken</option>
      </select>

      {type === "loan-given" && (
        <input
          className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
          placeholder="Person Name"
          value={person}
          onChange={(e) =>
            setPerson(e.target.value)
          }
        />
      )}

      <input
        className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
        placeholder="Category"
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      />

      <input
        className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
        placeholder="Account"
        value={account}
        onChange={(e) =>
          setAccount(e.target.value)
        }
      />

      <input
        type="date"
        className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
        value={date}
        onChange={(e) =>
          setDate(e.target.value)
        }
      />

      <textarea
        className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
        rows={4}
        placeholder="Notes"
        value={notes}
        onChange={(e) =>
          setNotes(e.target.value)
        }
      />

      <button
        type="submit"
        className="rounded bg-white px-6 py-3 font-semibold text-black"
      >
        Save Transaction
      </button>
    </form>
  );
}