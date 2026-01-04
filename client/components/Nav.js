import React from "react";
import { NavItems } from "./NavItems";

function Nav({ page, setPage }) {
  const changePage = (pageTitle) => {
    setPage(pageTitle);
  };
  const [result, setResult] = React.useState(null);
  return (
    <div className="flex flex-col w-[30%] lg:w-[15%] bg-black border-r-0 overflow-hidden">
      <h1 className="inline-block p-5 text-center text-xl xl:text-2xl ml-0 mt-3 mr-2 md:mr-4 mb-4 text-slate-800 font-bold cursor-pointer">
        <div className="inline text-white">Walker</div>
        <div className="text-sm xl:text-lg inline-block  mt-2 text-slate-300">
          LAB
        </div>
      </h1>
      <NavItems page={page} setPage={setPage} />
    </div>
  );
}

export default Nav;
