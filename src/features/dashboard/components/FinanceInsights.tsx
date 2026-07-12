import {
  CheckCircle2,
  AlertTriangle,
  BellRing,
} from "lucide-react";

const insights = [
  {
    title: "Good",
    color: "text-green-500",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    icon: <CheckCircle2 size={20} />,
    message:
      "You're saving 64% of your income this month. Great consistency.",
  },
  {
    title: "Watch",
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    icon: <AlertTriangle size={20} />,
    message:
      "Food spending is 18% higher than your monthly average.",
  },
  {
    title: "Reminder",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    icon: <BellRing size={20} />,
    message:
      "Loan repayment of ₹2,000 is due on 18 July.",
  },
];

export default function FinanceInsights() {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">

      <h2 className="mb-6 text-xl font-bold">
        Finance Insights
      </h2>

      <div className="space-y-4">

        {insights.map((item) => (

          <div
            key={item.title}
            className={`rounded-xl border p-5 transition-all duration-300 hover:scale-[1.01] ${item.bg} ${item.border}`}
          >

            <div className={`flex items-center gap-2 font-semibold ${item.color}`}>

              {item.icon}

              {item.title}

            </div>

            <p className="mt-3 text-sm leading-6 text-zinc-300">

              {item.message}

            </p>

          </div>

        ))}

      </div>

    </div>
  );
}