import React, { useState } from "react";

export const NavItems = ({ page, setPage }) => {
  return (
    <div className=" flex flex-col absolute mt-28 justify-center w-[30%] lg:w-[15%] text-lg">
      <div
        onClick={() => setPage("Home")}
        className={`text-center p-8 m-0 border-t-[1px] text-lg  ${
          page === "Home" ? "bg-white w-[101%]" : "bg-gray-800 text-white"
        }`}
      >
        Home
      </div>
      <div
        onClick={() => setPage("Upload")}
        className={`text-center   p-8 mt-[1px] text-lg  ${
          page === "Upload" ? "bg-white w-[101%]" : "bg-gray-700 text-white"
        }`}
      >
        Upload
      </div>
      <div
        onClick={() => setPage("Result")}
        className={`text-center p-8 mt-[1px]  text-lg  ${
          page === "Result" ? "bg-white w-[101%]" : "bg-gray-600 text-white"
        }`}
      >
        Result
      </div>
	  <div
        onClick={() => setPage("Test")}
        className={`text-center p-8 mt-[1px]  text-lg  ${
          page === "Test" ? "bg-white w-[101%]" : "bg-gray-500 text-white"
        }`}
      >
        Test
      </div>
    </div>
  );
};
