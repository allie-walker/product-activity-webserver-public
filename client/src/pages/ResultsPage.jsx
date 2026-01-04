import React from "react";
import Results from "../components/Results.jsx";
import { useResult } from "../context/ResultContext.jsx";

export default function ResultsPage() {
  const { result, setResult } = useResult();

  return <Results result={result} setResult={setResult} />;
}
