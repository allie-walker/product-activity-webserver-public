// pages/index.js
import Head from "next/head";
import React, { useState } from "react";
import Nav from "../components/Nav";
import SessionInfoSection from "../components/SessionInfoSection";
import About from "../components/About";
import Test from "../components/Test";
import Upload from "../components/Upload";
import Results from "../components/Results";

export default function Home() {
  const [page, setPage] = useState("Home");
  const [result, setResult] = useState(null);

  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen ">
      <div className="relative w-[100vw] h-[100vh] flex flex-row">
        <Nav page={page} setPage={setPage} />

        {page === "Home" && <About />}
        {page === "Upload" && <Upload setResult={setResult} />}
        {page === "Result" && <Results result={result} setResult={setResult} />}

        <SessionInfoSection page={page} />
        <Test page={page} />
      </div>
    </div>
  );
}
