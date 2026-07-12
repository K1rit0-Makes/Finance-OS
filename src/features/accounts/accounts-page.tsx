import { Link } from "react-router-dom";
import { Landmark, Wallet, CreditCard, Plus } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { useAccountStore } from "@/store/accounts";

export function AccountsPage() {
  const accounts = useAccountStore((state) => state.accounts);

  const total = accounts.reduce((sum, account) => sum + account.balance, 0);

  return (
    <>
      <PageHeader title="Accounts" />

      <div className="space-y-8 p-6">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-3xl font-bold">
              ₹{total.toLocaleString()}
            </h2>

            <p className="text-zinc-400">
              Total Balance
            </p>
          </div>

          <Link
            to="/accounts/new"
            className="flex items-center gap-2 rounded-lg bg-white px-5 py-2 font-semibold text-black"
          >
            <Plus size={18} />
            New Account
          </Link>

        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {accounts.map((account) => (

            <Link
              key={account.id}
              to={`/accounts/${account.id}`}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-zinc-600 hover:bg-zinc-800"
            >

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-xl font-semibold">
                    {account.name}
                  </h3>

                  <p className="text-zinc-500">
                    {account.bank}
                  </p>

                </div>

                {account.type === "Savings" && (
                  <Landmark className="text-green-400" />
                )}

                {account.type === "Cash" && (
                  <Wallet className="text-yellow-400" />
                )}

                {account.type === "Credit Card" && (
                  <CreditCard className="text-red-400" />
                )}

              </div>

              <div className="mt-6">

                <div className="text-3xl font-bold">
                  ₹{account.balance.toLocaleString()}
                </div>

                <div className="mt-2 text-sm text-zinc-500">
                  {account.type}
                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </>
  );
}