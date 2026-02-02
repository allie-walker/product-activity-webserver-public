import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LockIcon from "@mui/icons-material/Lock";
import PublicIcon from "@mui/icons-material/Public";

function SessionInfoSection({ page, sessionInfo, setSessionInfo }) {
  const navigate = useNavigate();
  const [elapsedTime, setElapsedTime] = useState("00:00:00");

  // Timer effect
  useEffect(() => {
    if (!sessionInfo || !sessionInfo.startTime || !sessionInfo.isLoading) return;

    const interval = setInterval(() => {
      const now = new Date();
      const diff = now - sessionInfo.startTime;
      const totalSeconds = diff / 1000;
      
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = Math.floor(totalSeconds % 60);
      const centiseconds = Math.floor((diff % 1000) / 10);
      
      setElapsedTime(
        `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
          2,
          "0"
        )}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`
      );
    }, 100);

    return () => clearInterval(interval);
  }, [sessionInfo]);

  return (
    <div
      className={`${
        page !== "Upload" ? "hidden" : ""
      } flex flex-col w-0 lg:w-[30%] bg-gray-100 rounded-tr-xl rounded-br-xl overflow-hidden ml-auto`}
    >
      <h1 className="inline-block p-5 text-center text-3xl ml-0 mt-0 mr-4 mb-4 text-slate-800 font-bold">
        Session Info
      </h1>

      {sessionInfo ? (
        <div className="flex-1 overflow-y-auto px-5">
          {/* Session Name */}
          <div className="mb-4">
            <p className="text-sm font-semibold text-gray-600">Session Name</p>
            <p className="text-base text-gray-800">{sessionInfo.sessionName}</p>
          </div>

          {/* Privacy Status */}
          <div className="mb-4 flex items-center gap-2">
            <p className="text-sm font-semibold text-gray-600">Status</p>
            {sessionInfo.isPrivate ? (
              <>
                <LockIcon sx={{ fontSize: 18, color: "#666" }} />
                <p className="text-sm text-gray-700">Private</p>
              </>
            ) : (
              <>
                <PublicIcon sx={{ fontSize: 18, color: "#666" }} />
                <p className="text-sm text-gray-700">Public</p>
              </>
            )}
          </div>

          {/* Elapsed Time */}
          <div className="mb-4">
            <p className="text-sm font-semibold text-gray-600">Elapsed Time</p>
            <p className="text-lg font-mono font-bold text-blue-600">
              {elapsedTime}
            </p>
          </div>

          {/* Files List */}
          <div className="mb-4">
            <p className="text-sm font-semibold text-gray-600 mb-2">
              Files ({sessionInfo.files.length})
            </p>
            <div className="max-h-64 overflow-y-auto">
              {sessionInfo.files.length > 0 ? (
                <ul className="list-disc list-inside space-y-1">
                  {sessionInfo.files.map((file, idx) => (
                    <li key={idx} className="text-xs text-gray-700 break-words">
                      {file.fileName}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-gray-500">No files uploaded</p>
              )}
            </div>
          </div>

          {/* Loading State */}
          {sessionInfo.isLoading && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
              <p className="text-sm text-blue-700 font-semibold">Processing...</p>
              <p className="text-xs text-blue-600 mt-1">Your prediction is running</p>
            </div>
          )}

          {/* View Results Button */}
          {!sessionInfo.isLoading && sessionInfo.result && (
            <button
              onClick={() => navigate("/results")}
              className="w-full mb-4 bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700 transition-colors font-semibold"
            >
              View Results
            </button>
          )}

          {/* Clear Button */}
          <button
            onClick={() => setSessionInfo(null)}
            className="w-full mt-4 bg-gray-400 text-white px-3 py-2 rounded text-sm hover:bg-gray-500 transition-colors"
          >
            Clear Session
          </button>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 text-center px-4">
            Submit files to see session information here
          </p>
        </div>
      )}
    </div>
  );
}

export default SessionInfoSection;
