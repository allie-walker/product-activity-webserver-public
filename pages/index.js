// pages/index.js
import Head from "next/head";
import React, { useState } from "react";
import Nav from "../components/Nav";
import SessionInfoSection from "../components/SessionInfoSection";
import About from "../components/About";
import Test from "../components/Test";
import Upload from "./upload";

export default function Home() {
  const [page, setPage] = useState("Home");

  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen ">
      <div className="relative w-[80vw] h-[80vh] bg-white shadow-xl mx-auto border-1 rounded-xl flex flex-row">
        <Nav page={page} setPage={setPage} />

        {page === "Home" && <About />}
        {page === "Upload" && <Upload />}

        <SessionInfoSection page={page} />
        <Test page={page} />
      </div>
    </div>
  );
}
