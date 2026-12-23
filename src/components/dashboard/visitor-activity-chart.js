"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function VisitorActivityChart({ data }) {
  return (
    <section className="dashboard-panel activity-panel">
      <div className="panel-heading">
        <div>
          <h3>Visitor Activity</h3>
          <p>Daily visitor volume over the last seven days</p>
        </div>
        <span className="chart-legend">
          <span aria-hidden="true" /> Visitors
        </span>
      </div>
      <div
        className="activity-chart"
        role="img"
        aria-label="Bar chart showing visitor activity over the last seven days"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#e9eeee" strokeDasharray="3 4" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#87959a", fontSize: 11 }}
              dy={9}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#87959a", fontSize: 10 }}
              width={34}
              allowDecimals={false}
            />
            <Tooltip
              cursor={{ fill: "#f4f8f7" }}
              contentStyle={{
                border: "1px solid #e2e8e9",
                borderRadius: 6,
                boxShadow: "0 5px 16px rgba(24, 37, 43, 0.08)",
                fontSize: 12,
              }}
              formatter={(value) => [`${value} visitors`, ""]}
            />
            <Bar dataKey="visitors" radius={[4, 4, 0, 0]} maxBarSize={38}>
              {data.map((entry, index) => (
                <Cell
                  key={entry.day}
                  fill={index === data.length - 1 ? "#24a696" : "#b9d8d2"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}