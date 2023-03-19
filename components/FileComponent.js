import React from "react";

const FileComponent = ({ handleEvent, index }) => {
  return (
    <div className="text-center my-2 w-full flex flex-row justify-center">
      <div className="w-[40%] mx-auto">
        <input
          className="w-full"
          name="antiSmash"
          onChange={(e) => handleEvent(e, index)}
          key={index}
          required
          type="file"
          accept=".gbk"
        ></input>
      </div>

      <div className="w-[40%] mx-auto">
        <input
          name="RX"
          key={index}
          className="w-full"
          type="file"
          accept=".txt"
          onChange={(e) => handleEvent(e, index)}
        ></input>
      </div>
    </div>
  );
};

export default FileComponent;
