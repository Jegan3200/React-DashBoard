/** @format */

import React, { useEffect, useState } from "react";
import PieCard from "./components/pieCard";

import BarCard from "./components/barCard";
// import sampleData from "./Data/SampleData";
import sampleData from "./Data/SampeData.js";

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(sampleData);
  }, []);

  return (
    <div className="page">
      <header className="header">
        <h2>React Vite charts</h2>
      </header>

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
