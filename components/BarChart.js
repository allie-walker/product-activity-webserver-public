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
      percent: {
        position: "right",
        beginAtZero: true,
        display: true,
        title: "Prob",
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
    datasets: [
      {
        label: charts[0],
        data: labels.map(() => faker.datatype.float({ min: 0, max: 1 })),
        backgroundColor: "green",
      },
      {
        label: charts,
        data: labels.map(() => faker.datatype.float({ min: 0, max: 1 })),
        backgroundColor: "blue",
      },
      {
        label: charts[2],
        data: labels.map(() => faker.datatype.float({ min: 0, max: 1 })),
        backgroundColor: "red",
      },
      {
        label: charts[3],
        data: labels.map(() => faker.datatype.float({ min: 0, max: 1 })),
        backgroundColor: "yellow",
      },
      {
        label: charts[4],
        data: labels.map(() => faker.datatype.float({ min: 0, max: 1 })),
        backgroundColor: "black",
      },
      {
        label: charts[5],
        data: labels.map(() => faker.datatype.float({ min: 0, max: 1 })),
        backgroundColor: "orange",
      },
    ],
  };

  const colors = ["blue", "orange", "yellow", "red", "black", "green"];
  const datas = {
    labels,
    datasets: charts.map((_label, index) => {
      return {
        label: charts[index],
        data: labels.map(() => faker.datatype.float({ min: 0, max: 1 })),
        backgroundColor: colors[index],
      };
    }),
  };

  return <Bar options={options} data={datas} />;
}
