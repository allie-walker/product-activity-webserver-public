import React, { useRef } from "react";

const FileComponent = ({ handleFileChange, handleDeleteFile, index, rgi }) => {
  const antiSmashRef = useRef(null);
  const rgiRef = useRef(null);

  const antiSmashFile = antiSmashRef.current?.files?.[0];
  const rgiFile = rgiRef.current?.files?.[0];

  const truncateFileName = (name, maxLength = 25) => {
    if (!name || name.length <= maxLength) return name;
    const ellipsis = "...";
    const charsToShow = maxLength - ellipsis.length;
    const frontChars = Math.ceil(charsToShow / 2);
    const backChars = Math.floor(charsToShow / 2);
    return name.slice(0, frontChars) + ellipsis + name.slice(-backChars);
  };

  return (
    <div className="w-full flex justify-center">
      <div className="flex flex-row items-center gap-6">
        <span className="text-gray-600 font-semibold w-6">{index + 1}</span>
        {/* antiSMASH file input */}
        <input
          ref={antiSmashRef}
          className="hidden"
          name="antiSmash"
          onChange={(e) => handleFileChange(e, index)}
          type="file"
          accept=".gbk"
        />
        <button
          type="button"
          onClick={() => antiSmashRef.current?.click()}
          className={`hover:underline text-center w-[180px] ${
            antiSmashFile
              ? "text-slate-700 hover:text-slate-900"
              : "text-gray-400 hover:text-gray-600"
          }`}
          title={antiSmashFile?.name || "No antiSMASH file"}
        >
          {truncateFileName(antiSmashFile?.name || "No antiSMASH file")}
        </button>

        {/* RGI file input if applicable */}
        {rgi !== "none" && rgi !== "" ? (
          <>
            <input
              ref={rgiRef}
              className="hidden"
              name="RX"
              onChange={(e) => handleFileChange(e, index)}
              type="file"
              accept=".txt"
            />
            <button
              type="button"
              onClick={() => rgiRef.current?.click()}
              className={`hover:underline text-center w-[180px] ${
                rgiFile
                  ? "text-slate-700 hover:text-slate-900"
                  : "text-gray-400 hover:text-gray-600"
              }`}
              title={rgiFile?.name || "Select RGI file"}
            >
              {truncateFileName(rgiFile?.name || "Select RGI file")}
            </button>
          </>
        ) : (
          <div className="w-[180px] text-center text-gray-400" title="Select RGI file">
            No RGI version
          </div>
        )}

        {/* Delete button with X */}
        <button
          type="button"
          onClick={() => handleDeleteFile(index)}
          className="bg-red-500 hover:bg-red-600 text-white font-bold w-6 h-6 flex items-center justify-center rounded text-sm"
          title="Delete"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default FileComponent;
