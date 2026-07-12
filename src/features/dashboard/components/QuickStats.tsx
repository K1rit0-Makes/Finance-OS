import {
  CalendarDays,
  Clock3,
  CalendarRange,
} from "lucide-react";

const stats = [
  {
    title: "Today",
    amount: "₹230",
    subtitle: "4 Transactions",
    icon: <Clock3 size={18} />,
  },
  {
    title: "Yesterday",
    amount: "₹520",
    subtitle: "6 Transactions",
    icon: <CalendarDays size={18} />,
  },
  {
    title: "This Week",
    amount: "₹3,250",
    subtitle: "18 Transactions",
    icon: <CalendarRange size={18} />,
  },
];

export default function QuickStats() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-all duration-300 hover:border-zinc-700 hover:shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-zinc-400 text-sm">
              {stat.title}
            </span>

            <div className="text-zinc-500">
              {stat.icon}
            </div>
          </div>

          <div className="mt-3 text-3xl font-bold">
            {stat.amount}
          </div>

          <div className="mt-2 text-sm text-zinc-500">
            {stat.subtitle}
          </div>
        </div>
      ))}
    </div>
  );
}