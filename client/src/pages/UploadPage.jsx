import React, { useState } from "react";
import Upload from "../components/Upload.jsx";
import { useResult } from "../context/ResultContext.jsx";
import SessionInfoSection from "../components/SessionInfoSection.jsx";

export default function UploadPage() {
  const { setResult } = useResult();
  const [sessionInfo, setSessionInfo] = useState(null);

  return (
    <div className="flex flex-row flex-1 w-full">
      <Upload setResult={setResult} setSessionInfo={setSessionInfo} />
      <SessionInfoSection page="Upload" sessionInfo={sessionInfo} setSessionInfo={setSessionInfo} />
    </div>
  );
}
