import React from "react";
import { useParams } from "react-router-dom";
import Results from "../components/Results.jsx";
import { useResult } from "../context/ResultContext.jsx";

export default function ResultsPage() {
  const { result, setResult } = useResult();
  const { sessionId } = useParams();

  return <Results result={result} setResult={setResult} initialSessionId={sessionId} />;
}
