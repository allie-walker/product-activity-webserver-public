import Head from "next/head";
import Image from "next/image";
import UploadSection from "../components/UploadSection";
import Nav from "../components/Nav";
import SessionInfoSection from "../components/SessionInfoSection";
import styles from "../styles/Home.module.css";
import React, { useState } from "react";
import About from "../components/About";
import Test from "../components/Test";
import FormData from 'form-data';

export default function Home() {
  const [page, setPage] = useState("Home");
  //const [sessionName, setSessionName] = useState("");

  const [versions, setVersions] = useState({ antiSMASH: "", RGI: "" }); //not sure I need this two lines?
  const [sessionEmail, setSessionEmail] = useState("");
  var formData = new FormData()
  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen ">
      <div className="relative w-[80vw] h-[80vh] bg-white shadow-xl mx-auto border-1 rounded-xl flex flex-row">
        <Nav page={page} setPage={setPage} />


        <About />
        <UploadSection
          page={page}
          //doc={doc}
          //setDoc={setDoc}
          //sessionName={sessionName}
          //setSessionName={setSessionName}
		  //formData={formData}
        />
        <SessionInfoSection page={page} />
		<Test page={page} />
      </div>
    </div>
  );
}
