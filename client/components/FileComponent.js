import React from "react";

const FileComponent = ({ handleFileChange, handleDeleteFile, index, rgi }) => {
  return (
    <div className="w-full flex justify-center my-2">
      <div className="flex flex-row items-center gap-2 w-fit">
        {/* antiSMASH file input */}
        <input
          className="file-input file-input-bordered file-input-sm w-[220px]"
          name="antiSmash"
          onChange={(e) => handleFileChange(e, index)}
          required
          type="file"
          accept=".gbk"
        />

        {/* RGI file input if applicable */}
        {rgi !== "none" && rgi !== "" && (
          <input
            className="file-input file-input-bordered file-input-sm w-[220px]"
            name="RX"
            onChange={(e) => handleFileChange(e, index)}
            type="file"
            accept=".txt"
          />
        )}

        {/* Delete button */}
        <button
          type="button"
          onClick={() => handleDeleteFile(index)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default FileComponent;
