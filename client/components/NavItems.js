import React, { useState } from "react";
import Link from "next/link";
export const NavItems = ({ page, setPage }) => {
  return (
    <div className=" flex flex-col absolute mt-28 justify-center w-[30%] lg:w-[15%] text-lg">

      <Link href="/">
        <div
          onClick={() => setPage("Home")}
          className={`text-center p-8 m-0 border-t-[1px] text-lg  ${
            page === "Home" ? "bg-white w-[101%]" : "bg-gray-800 text-white"
          }`}
        >
          Home
        </div>
      </Link>
      <Link href="/upload">
        <div
          onClick={() => setPage("Upload")}
          className={`text-center p-8 mt-[1px] text-lg  ${
            page === "Upload" ? "bg-white w-[101%]" : "bg-gray-700 text-white"
          }`}
        >
          Upload
        </div>
      </Link>
      <Link href="/results">
        <div
          onClick={() => setPage("Result")}
          className={`text-center p-8 mt-[1px]  text-lg  ${
            page === "Result" ? "bg-white w-[101%]" : "bg-gray-600 text-white"
          }`}
        >
          Result
        </div>
      </Link>

    </div>
  );
};
