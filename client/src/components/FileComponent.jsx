import React, { useRef } from "react";

const FileComponent = ({ handleFileChange, handleDeleteFile, index, rgi, isLastItem = false }) => {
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
              : "text-blue-500 hover:text-blue-700"
          }`}
          title={antiSmashFile?.name || "Select antiSMASH file"}
        >
          {truncateFileName(antiSmashFile?.name || "Select antiSMASH file")}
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
                  : "text-blue-500 hover:text-blue-700"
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
          className={`font-bold text-lg ${
            isLastItem
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-400 hover:text-red-500"
          }`}
          title={isLastItem ? "Cannot delete the last file input" : "Delete"}
          disabled={isLastItem}
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default FileComponent;
