import {
  ArrowDownRight,
  ArrowUpRight,
  Landmark,
  Wallet,
} from "lucide-react";

function Card({
  title,
  amount,
  icon,
  color,
}: {
  title: string;
  amount: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-zinc-400">{title}</span>

        <div
          className={`rounded-lg p-2 ${color}`}
        >
          {icon}
        </div>
      </div>

      <div className="text-2xl font-bold">
        {amount}
      </div>
    </div>
  );
}

export default function TransactionStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <Card
        title="Income"
        amount="₹83,000"
        icon={<ArrowUpRight size={20} />}
        color="bg-green-500/15 text-green-500"
      />

      <Card
        title="Expenses"
        amount="₹24,999"
        icon={<ArrowDownRight size={20} />}
        color="bg-red-500/15 text-red-500"
      />

      <Card
        title="Investments"
        amount="₹8,000"
        icon={<Landmark size={20} />}
        color="bg-yellow-500/15 text-yellow-500"
      />

      <Card
        title="Net Balance"
        amount="₹58,001"
        icon={<Wallet size={20} />}
        color="bg-sky-500/15 text-sky-500"
      />

    </div>
  );
}