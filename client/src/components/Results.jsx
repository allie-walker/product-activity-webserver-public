import { BarChart } from "../components/BarChart";
import Nav from "../components/Nav";
import { useState } from "react";

// Constants
const COLORS = [
  ["142459", "176BA0", "19AADE", "1AC9E6", "1cd4d4"],
  ["29066B", "7D3AC1", "AF4BCE", "DB4CB2", "EB548C"],
];

const ACTIVITY_TYPES = [
  { key: "antibacterial", label: "Antibacterial Activity" },
  { key: "antigrampos", label: "Anti-gram Positive Activity" },
  { key: "antigramneg", label: "Anti-gram Negative Activity" },
  { key: "antieuk", label: "Antifungal or Antitumor or Cytotoxic Activity" },
  { key: "antifungal", label: "Antifungal Activity" },
  { key: "antitumor", label: "Antitumor or Cytotoxic Activity" },
];

const CLASSIFIER_LABELS = ["Decision Tree", "Logistic Regression", "SVM"];

export default function Home({ result }) {
  const [page, setPage] = useState("Result");
  const [selectedClassifier, setSelectedClassifier] = useState(0); // 0=tree, 1=logistic, 2=svm

  if (!result || !result.files || result.files.length === 0) {
    return (
      <div className="font-inter w-screen flex flex-col justify-center h-screen ">
        <div className="relative w-[100vw] h-[100vh] bg-white shadow-xl mx-auto border-1 rounded-xl flex flex-row">
          <Nav page={page} setPage={setPage} />
          <div className="mt-5 w-[60vw] mx-auto my-auto text-center">
            <p className="text-gray-600">
              No results available. Please upload files first.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen ">
      <div className="relative w-[100vw] h-[100vh] bg-white shadow-xl mx-auto border-1 rounded-xl flex flex-row">
        <Nav page={page} setPage={setPage} />

        <div className="mt-5 w-[60vw] mx-auto overflow-y-auto pb-5">
          <div className="text-center mb-4">
            <h2 className="text-2xl font-bold">
              {result.sessionName || "Results"}
            </h2>
            <p className="text-gray-600">{result.files.length} file(s)</p>
          </div>

          {/* Classifier Selection Tabs */}
          <div className="flex gap-2 mb-6 border-b-2 border-gray-200 justify-center">
            {CLASSIFIER_LABELS.map((label, index) => (
              <button
                key={index}
                onClick={() => setSelectedClassifier(index)}
                className={`px-4 py-2 font-semibold transition-colors ${
                  selectedClassifier === index
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Render a separate graph for each activity type */}
          {ACTIVITY_TYPES.map((activity, activityIndex) => {
            // Create labels array with file names
            const labels = result.files.map((file) => file.fileName);

            // Create dataset with values from the selected classifier
            const dataset = [
              {
                label: activity.label,
                data: result.files.map((file) => {
                  const activityResults = file.results[activity.key];
                  return activityResults
                    ? activityResults[selectedClassifier]
                    : 0;
                }),
                backgroundColor:
                  "#" + COLORS[0][activityIndex % COLORS[0].length],
              },
            ];

            return (
              <div key={activity.key} className="mb-8">
                <h3 className="text-lg font-semibold text-center mb-2">
                  {activity.label}
                </h3>
                <div className="flex flex-col mx-auto">
                  <BarChart
                    _title={activity.label}
                    labels={labels}
                    dataset={dataset}
                    modelChart={[]}
                    charts={[]}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
