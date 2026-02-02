import React from "react";
import { Link, useLocation } from "react-router-dom";

export const NavItems = () => {
  const location = useLocation();
  const isActive = (path) => {
    if (path === "/results") {
      return location.pathname === "/results" || location.pathname.startsWith("/results/");
    }
    return location.pathname === path;
  };

  return (
    <div className=" flex flex-col absolute mt-28 justify-center w-[30%] lg:w-[15%] text-lg">
      <Link to="/">
        <div
          className={`text-center p-8 m-0 border-t-[1px] text-lg cursor-pointer ${
            isActive("/") ? "bg-white w-[101%]" : "bg-gray-700 text-white"
          }`}
        >
          Home
        </div>
      </Link>
      <Link to="/upload">
        <div
          className={`text-center p-8 mt-[1px] text-lg cursor-pointer ${
            isActive("/upload") ? "bg-white w-[101%]" : "bg-gray-700 text-white"
          }`}
        >
          Upload
        </div>
      </Link>
      <Link to="/results">
        <div
          className={`text-center p-8 mt-[1px]  text-lg cursor-pointer ${
            isActive("/results")
              ? "bg-white w-[101%]"
              : "bg-gray-700 text-white"
          }`}
        >
          Results
        </div>
      </Link>
    </div>
  );
};
