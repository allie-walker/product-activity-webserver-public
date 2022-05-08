import React from "react";

function SessionInfoSection({ page }) {
  return (
    <div
      className={`${
        page !== "Upload" ? "hidden" : ""
      } flex flex-col w-0 lg:w-[30%] bg-gray-100 rounded-tr-xl rounded-br-xl overflow-hidden`}
    >
      <h1 className="inline-block p-5 text-center text-3xl ml-0 mt-0 mr-4 mb-4 text-slate-800 font-bold cursor-pointer">
        Session Info
      </h1>
    </div>
  );
}

export default SessionInfoSection;
