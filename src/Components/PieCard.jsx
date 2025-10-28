/** @format */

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
      <div>
        <ResponsiveContainer width="100%" aspect={1.5}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="category"
              innerRadius={30}
              outerRadius={100}
              label
              paddingAngle={3}
            >
              {data.map((entry, idx) => (
                <Cell
                  key={entry.id ?? idx}
                  fill={COLORS[idx % COLORS.length]}
                />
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
