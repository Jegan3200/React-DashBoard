import React from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  Cell,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#4E79A7", "#E15759", "#600b8aff", "#F28E2B", "#ce4ca9ff"];

export default function PieCard({ data }) {
  return (
    <div className="card">
      <h3 className="card-title">Pie Chart</h3>
      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="category"
              innerRadius={40}
              outerRadius={100}
              label
              paddingAngle={4}
            >
              {data.map((entry, idx) => (
                <Cell key={entry.id ?? idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => v} />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
