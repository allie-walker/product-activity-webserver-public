import { BarChart } from "../components/BarChart";
import Nav from "../components/Nav";
import { useState, useEffect } from "react";
import { faker } from "@faker-js/faker";

import { MultiSelect } from "primereact/multiselect";
import "primereact/resources/primereact.css";
import "primereact/resources/themes/saga-blue/theme.css";

export default function Home({ results }) {
  const [page, setPage] = useState("Result");
  const [sessionName, setSessionName] = useState("");
  const [versions, setVersions] = useState({ antiSMASH: "", RGI: "" });
  const [sessionEmail, setSessionEmail] = useState("");
  const [modelChart, setModelChart] = useState([]);
  const [dataset, setDataset] = useState([]);
  const MEGABYTE = 1024;
  const MBS = 100;
  const MAX_SIZE = MBS * MEGABYTE;
  const [invalid, setInvalid] = useState(false);
  function handleEvent(event, index) {
    const name = event.target.name;
    const file = event.target.files[0];
    const list = [...inputList];
    list[index][name] = file;
    setInputList(list);
    console.log(index);
    console.log(inputList);
    checkNames();
  }
  function readNames(name) {
    if (sessionName.length === 0) {
      setInvalid(true);
      return true;
    }
    const invalidStr = [
      "SELECT",
      "DELETE",
      ";",
      "DROP",
      "TRUNCATE",
      "COMMIT",
      "GRANT ALL",
      "CREATE",
      "REPLACE",
    ];
    if (invalidStr.some((v) => name.toUpperCase().includes(v))) {
      console.log(name);
      setInvalid(true);
      return true;
    }
    if (invalidStr.some((v) => name.toUpperCase().includes(v))) {
      setInvalid(true);
      return true;
    }
  }
  function checkNames() {
    if (sessionName.length === 0) {
      setInvalid(true);
      return true;
    }
    const invalidStr = [
      "SELECT",
      "DELETE",
      ";",
      "DROP",
      "TRUNCATE",
      "COMMIT",
      "GRANT ALL",
      "CREATE",
      "REPLACE",
    ];
    if (invalidStr.some((v) => sessionName.toUpperCase().includes(v))) {
      console.log(sessionName);
      setInvalid(true);
      return true;
    }
    if (invalidStr.some((v) => sessionEmail.toUpperCase().includes(v))) {
      setInvalid(true);
      return true;
    }

    setInvalid(false);
    return false;
    // for ()
  }
  const colors = [
    ["142459", "176BA0", "19AADE", "1AC9E6", "1cd4d4"],
    ["29066B", "7D3AC1", "AF4BCE", "DB4CB2", "EB548C"],
  ];
  useEffect(() => {
    console.log(results);
    const temp = modelChart.map((val, index) => {
      return {
        label: charts[val],
        // dummy data
        data: labels.map(() => faker.datatype.float({ min: 0, max: 1 })),
        backgroundColor: "#" + colors[0][index],
      };
    });
    setDataset(temp);
  }, [modelChart]);

  // dummy data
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

  const options = [
    { label: "Antibacterial Activity", value: 0 },
    { label: "Anti-gram Positive Energy", value: 1 },
    { label: "Anti-gram Negative Energy", value: 2 },
    {
      label: "Antifugnal or Antitumor or Cytotoxic Activity",
      value: 3,
    },
    { label: "Antifungal Activity", value: 4 },
    { label: "Antitumor or Cytotoxic Activity", value: 5 },
  ];

  const charts = [
    "Antibacterial Activity",
    "Anti-gram Positive Energy",
    "Anti-gram Negative Energy",
    "Antifugnal or Antitumor or Cytotoxic Activity",
    "Antifungal Activity",
    "Antitumor or Cytotoxic Activity",
  ];

  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen ">
      <div className="relative w-[100vw] h-[100vh] bg-white shadow-xl mx-auto border-1 rounded-xl flex flex-row">
        <Nav page={page} setPage={setPage} />

        <div className="mt-5 w-[60vw] mx-auto my-auto">
          <div className="justify-center w-full mx-auto">
            <label className="inline-block w-full  mx-auto text-center">
              Session Name:{" "}
              <input
                className="border-2 text-center rounded-sm  m-auto"
                type="text"
                required
                placeholder="Enter session name"
                value={sessionName}
                onChange={(e) => {
                  setSessionName(e.target.value);
                  readNames(e.target.value);
                  //find session and display information
                }}
              />
            </label>
          </div>
          <div className="text-center text-black text-sm">
            Select Study:
            <MultiSelect
              value={modelChart}
              onChange={(e) => setModelChart(e.value)}
              options={options}
              optionLabel="label"
              optionValue="value"
              placeholder="Select Model"
              maxSelectedLabels={0}
              className="m-2"
            />
          </div>
          <div className="flex flex-col mx-auto my-auto">
            <BarChart
              _title={"chart"}
              labels={labels}
              dataset={dataset}
              modelChart={modelChart}
              charts={charts}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
