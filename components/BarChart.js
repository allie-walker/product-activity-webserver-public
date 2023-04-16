import React from "react";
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
import { faker } from "@faker-js/faker";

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
export function BarChart({ _title, labels, dataset }) {
  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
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

  return <Bar options={options} data={data} />;
}
