import React from "react";
import Upload from "../components/Upload.jsx";
import { useResult } from "../context/ResultContext.jsx";

export default function UploadPage() {
  const { setResult } = useResult();

  return <Upload setResult={setResult} />;
}
