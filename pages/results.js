import { BarChart } from "../components/BarChart";
import Nav from "../components/Nav";
import { useState } from "react";
import { faker } from "@faker-js/faker";
import { MultiSelect } from "multiselect-react-dropdown";
export default function Home() {
  const [page, setPage] = useState("Result");
  const [sessionName, setSessionName] = useState("");
  const [versions, setVersions] = useState({ antiSMASH: "", RGI: "" });
  const [sessionEmail, setSessionEmail] = useState("");
  const labels = [
    "QOIL01000001_001",
    "QOIL01000001_002",
    "QOIL01000002_001",
    "QOIL01000002_001",
    "QOIL01000002_001",
    "QOIL01000002_001",
    "QOIL01000002_001",
    "QOIL01000002_001",
    "QOIL01000002_001",
  ];
  const charts = [
    "Antibacterial Activity",
    "Anti-gram Positive Energy",
    "Anti-gram Negative Energy",
    "Antifugnal or Antitumor or Cytotoxic Activity",
    "Antifungal Activity",
    "Antitumor or Cytotoxic Activity",
  ];
  const data = labels.map(() => faker.datatype.float({ min: 0, max: 1 }));
  const [chart, setChart] = useState(charts[0]);
  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen ">
      <div className="relative w-[80vw] h-[80vh] bg-white shadow-xl mx-auto border-1 rounded-xl flex flex-row">
        <Nav page={page} setPage={setPage} />

        <div className="w-[60vw] mx-auto my-auto">
          <div className="text-center">
            <label className="text-centered">
              Select Model:
              <select
                className="mx-4 border-2 rounded-md"
                name="selection"
                id=""
                onChange={(e) => setChart(e.target.value)}
              >
                {charts.map((title) => {
                  return <option value={title}>{title}</option>;
                })}
              </select>
            </label>
          </div>
          <div className="grid grid-cols-3  mx-auto my-auto">
            <BarChart _title={chart} labels={labels} dataset={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
