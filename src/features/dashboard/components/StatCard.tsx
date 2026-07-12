import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Trend = "up" | "down" | "neutral";

interface StatCardProps {
  title: string;
  amount: string;
  subtitle?: string;
  icon: ReactNode;
  trend?: Trend;
}

export default function StatCard({
  title,
  amount,
  subtitle,
  icon,
  trend = "neutral",
}: StatCardProps) {
  return (
    <div className="group rounded-2xl border border-zinc-800 bg-zinc-900 p-5 transition-all duration-300 hover:border-zinc-700 hover:shadow-xl">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-zinc-400">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight">
            {amount}
          </h2>

        </div>

        <div className="rounded-xl bg-zinc-800 p-3 text-zinc-200">
          {icon}
        </div>

      </div>

      {subtitle && (

        <div
          className={`mt-5 flex items-center gap-2 text-sm font-medium ${
            trend === "up"
              ? "text-green-500"
              : trend === "down"
              ? "text-red-500"
              : "text-zinc-400"
          }`}
        >

          {trend === "up" && <ArrowUpRight size={16} />}

          {trend === "down" && <ArrowDownRight size={16} />}

          <span>{subtitle}</span>

        </div>

      )}

    </div>
  );
}