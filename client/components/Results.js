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
  const [sessions, setSessions] = useState([]);
  const [selectedSessionId, setSelectedSessionId] = useState(null);
  const [currentSessionData, setCurrentSessionData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const MEGABYTE = 1024;
  const MBS = 100;
  const MAX_SIZE = MBS * MEGABYTE;
  const [invalid, setInvalid] = useState(false);

  // Fetch all sessions on mount
  useEffect(() => {
    fetchSessions();
    // If results prop is provided, use it
    if (results) {
      setCurrentSessionData(results);
      setSessionName(results.sessionName || "");
      setSessionEmail(results.email || "");
    }
  }, [results]);

  async function fetchSessions() {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/upload/sessions");
      if (!response.ok) throw new Error("Failed to fetch sessions");
      const data = await response.json();
      setSessions(data.data);
      setError("");
    } catch (err) {
      console.error("Error fetching sessions:", err);
      setError("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  }

  async function loadSession(sessionId) {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:3000/upload/sessions/${sessionId}`);
      if (!response.ok) throw new Error("Failed to fetch session data");
      const data = await response.json();
      setCurrentSessionData(data.data);
      setSessionName(data.data.sessionName);
      setSessionEmail(data.data.email);
      setSelectedSessionId(sessionId);
      setError("");
    } catch (err) {
      console.error("Error loading session:", err);
      setError("Failed to load session data");
    } finally {
      setLoading(false);
    }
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
          {/* Session Browser Section */}
          <div className="mb-6 border-b pb-4">
            <h3 className="text-lg font-bold mb-3 text-gray-800">Browse Sessions</h3>
            {loading ? (
              <p className="text-gray-600">Loading sessions...</p>
            ) : error ? (
              <p className="text-red-600 text-sm">{error}</p>
            ) : sessions.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {sessions.map((session) => (
                  <button
                    key={session._id}
                    onClick={() => loadSession(session._id)}
                    className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                      selectedSessionId === session._id
                        ? "bg-blue-700 text-white"
                        : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                    }`}
                  >
                    {session.sessionName}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-sm">No sessions found</p>
            )}
          </div>

          {/* Current Session Display */}
          {currentSessionData && (
            <>
              <div className="justify-center w-full mx-auto">
                <label className="inline-block w-full  mx-auto text-center">
                  Session Name:{" "}
                  <input
                    className="border-2 text-center rounded-sm  m-auto"
                    type="text"
                    readOnly
                    value={sessionName}
                  />
                </label>
              </div>
              <div className="text-center text-black text-sm mt-4">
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
            </>
          )}

          {!currentSessionData && !loading && (
            <p className="text-center text-gray-600">Select a session to view results</p>
          )}
        </div>
      </div>
    </div>
  );
}
