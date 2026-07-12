import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/layout/page-header";
import { useAccountStore } from "@/store/accounts";
import type { Account } from "@/types";

export default function NewAccountPage() {
  const navigate = useNavigate();

  const addAccount = useAccountStore((state) => state.addAccount);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const account: Account = {
      id: crypto.randomUUID(),

      name: String(form.get("name")),

      bank: String(form.get("bank")),

      type: form.get("type") as Account["type"],

      balance: Number(form.get("balance")),

      openingBalance: Number(form.get("balance")),

      accountNumber: String(form.get("accountNumber")),

      ifsc: String(form.get("ifsc")),

      notes: String(form.get("notes")),
    };

    addAccount(account);

    navigate("/accounts");
  }

  return (
    <>
      <PageHeader title="New Account" />

      <div className="p-6">

        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-2xl space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6"
        >

          <input
            name="name"
            placeholder="Account Name"
            required
            className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
          />

          <input
            name="bank"
            placeholder="Bank"
            required
            className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
          />

          <select
            name="type"
            className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
          >
            <option>Savings</option>
            <option>Current</option>
            <option>Cash</option>
            <option>Credit Card</option>
          </select>

          <input
            name="balance"
            type="number"
            placeholder="Balance"
            required
            className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
          />

          <input
            name="accountNumber"
            placeholder="Account Number"
            className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
          />

          <input
            name="ifsc"
            placeholder="IFSC"
            className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
          />

          <textarea
            name="notes"
            placeholder="Notes"
            rows={4}
            className="w-full rounded border border-zinc-700 bg-zinc-950 p-3"
          />

          <button
            className="rounded bg-white px-6 py-3 font-semibold text-black"
          >
            Save Account
          </button>

        </form>

      </div>
    </>
  );
}