import React, { useRef, useCallback } from "react";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);
const charts = [
  "Antibacterial Activity",
  "Anti-gram Positive Energy",
  "Anti-gram Negative Energy",
  "Antifugnal or Antitumor or Cytotoxic Activity",
  "Antifungal Activity",
  "Antitumor or Cytotoxic Activity",
];
export function BarChart({ _title, labels, dataset, modelChart, charts }) {
  let ref = useRef(null);

  const exportImage = useCallback(() => {
    const imageLink = document.createElement("a");
    imageLink.download =
      _title + modelChart.map((val) => charts[val]) + "chart.png";
    imageLink.href = ref.current.toBase64Image();
    imageLink.click();
  });
  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 1.0,
        display: true,
        title: "probability",
      },
    },
    plugins: {
      legend: {
        position: "top",
        display: true,
      },
      title: {
        display: true,
        text: _title,
      },
    },
  };

  const data = {
    labels,
    datasets: dataset,
  };

  return (
    <div className="w-full h-full flex justify-center">
      <Bar ref={ref} options={options} data={data} redraw={true} />

      <div className="w-full mx-auto m-8">
        <ArrowDownTrayIcon
          onClick={exportImage}
          className="cursor-pointer w-5"
        />
      </div>
    </div>
  );
}
