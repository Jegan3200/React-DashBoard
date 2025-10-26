import React, { useEffect, useState } from "react";
import PieCard from "./components/pieCard";

import BarCard from "./components/barCard";
// import sampleData from "./Data/SampleData";
import sampleData from './Data/SampeData.js'

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(sampleData);
  }, []);

  return (
    <div className="page">
      <header className="header">
        <h1>React Vite — Pie & Bar Charts</h1>
      </header>

      {/* Side-by-side responsive charts */}
      <section className="charts-row">
        <div className="chart-wrapper">
          <PieCard data={data} />
        </div>

        <div className="chart-wrapper">
          <BarCard data={data} />
        </div>
      </section>
    </div>
  );
}
