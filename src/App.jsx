import React from "react";
import PieCard from "./Components/PieCard";
import BarCard from "./Components/BarCard";
import { sampleData, COLORS } from "./Data/sampleData";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Report - Page</h1>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BarCard data={sampleData} colors={COLORS} />
          <PieCard data={sampleData} colors={COLORS} />
        </section>
      </div>
    </div>
  );
}
