/** @format */

import { useEffect, useState } from "react";
import PieCard from "./components/pieCard";

import BarCard from "./components/barCard";
import SampleData from "./Data/SampleData.js";

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(SampleData);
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
