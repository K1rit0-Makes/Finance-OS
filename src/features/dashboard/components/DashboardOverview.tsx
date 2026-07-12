import {
  Wallet,
  Landmark,
  HandCoins,
  PiggyBank,
  TrendingUp,
  ReceiptIndianRupee,
} from "lucide-react";

import StatCard from "./StatCard";
import ExpenseChart from "./ExpenseChart";
import MonthlySummary from "./MonthlySummary";
import RecentTransactions from "./RecentTransactions";
import QuickStats from "./QuickStats";
import FinanceInsights from "./FinanceInsights";

export default function DashboardOverview() {
  return (
    <div className="space-y-8">

      {/* ===================================== */}
      {/* AVAILABLE BALANCE */}
      {/* ===================================== */}

      <div className="grid gap-6 lg:grid-cols-2">

        <div className="lg:col-span-2">

          <StatCard
            title="Available Balance"
            amount="₹52,340"
            subtitle="Available to spend"
            icon={<Wallet size={28} />}
            trend="up"
          />

        </div>

      </div>

      {/* ===================================== */}
      {/* SECOND ROW */}
      {/* ===================================== */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="You Owe"
          amount="₹14,000"
          subtitle="2 loans • Next payment 18 Jul"
          icon={<Landmark size={28} />}
          trend="down"
        />

        <StatCard
          title="People Owe You"
          amount="₹5,800"
          subtitle="4 people • View →"
          icon={<HandCoins size={28} />}
        />

        <StatCard
          title="Invested"
          amount="₹1,26,000"
          subtitle="Growing long-term wealth"
          icon={<PiggyBank size={28} />}
          trend="up"
        />

      </div>

      {/* ===================================== */}
      {/* THIRD ROW */}
      {/* ===================================== */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="Spent This Month"
          amount="₹24,500"
          subtitle="11% more than last month"
          icon={<ReceiptIndianRupee size={28} />}
          trend="down"
        />

        <StatCard
          title="Earned This Month"
          amount="₹68,000"
          subtitle="Salary + Freelancing"
          icon={<TrendingUp size={28} />}
          trend="up"
        />

        <StatCard
          title="Savings"
          amount="₹43,500"
          subtitle="64% Savings Rate"
          icon={<PiggyBank size={28} />}
          trend="up"
        />

      </div>

      {/* ===================================== */}
      {/* QUICK STATS */}
      {/* ===================================== */}

      <QuickStats />

      {/* ===================================== */}
      {/* CHART + SUMMARY */}
      {/* ===================================== */}

      <div className="grid gap-6 xl:grid-cols-2">

        <ExpenseChart />

        <MonthlySummary />

      </div>

      {/* ===================================== */}
      {/* AI INSIGHTS */}
      {/* ===================================== */}

      <FinanceInsights />

      {/* ===================================== */}
      {/* ACTIVITY */}
      {/* ===================================== */}

      <RecentTransactions />

    </div>
  );
}