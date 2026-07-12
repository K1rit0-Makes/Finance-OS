import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { name: "Food", value: 8400, color: "#22c55e" },
  { name: "Shopping", value: 3500, color: "#ef4444" },
  { name: "Transport", value: 2500, color: "#3b82f6" },
  { name: "Entertainment", value: 1800, color: "#eab308" },
  { name: "Education", value: 1200, color: "#a855f7" },
];

const total = data.reduce((a, b) => a + b.value, 0);

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;

  const item = payload[0].payload;

  const percent = ((item.value / total) * 100).toFixed(1);

  return (
    <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 shadow-xl">

      <div className="font-semibold text-white">

        {item.name}

      </div>

      <div className="mt-2 text-green-400">

        ₹{item.value.toLocaleString()}

      </div>

      <div className="text-zinc-400">

        {percent}%

      </div>

    </div>
  );
}

export default function ExpenseChart() {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">

      <div className="mb-1 text-3xl font-bold">

        Expense Breakdown

      </div>

      <div className="mb-6 text-zinc-500">

        Current Month

      </div>

      <div className="grid items-center gap-6 lg:grid-cols-2">

        <div className="h-[320px]">

          <ResponsiveContainer>

            <PieChart>

              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={3}
                animationDuration={900}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                  />
                ))}
              </Pie>

              <Tooltip content={<CustomTooltip />} />

            </PieChart>

          </ResponsiveContainer>

        </div>

        <div className="space-y-4">

          {data.map((item) => (

            <div
              key={item.name}
              className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 p-4 transition hover:border-zinc-700"
            >

              <div className="flex items-center gap-3">

                <div
                  className="h-4 w-4 rounded-full"
                  style={{
                    background: item.color,
                  }}
                />

                <span>{item.name}</span>

              </div>

              <div className="font-semibold">

                ₹{item.value.toLocaleString()}

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}