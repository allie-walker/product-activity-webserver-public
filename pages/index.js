import Head from "next/head";
import Image from "next/image";
import UploadSection from "../components/UploadSection";
import Nav from "../components/Nav";
import SessionInfoSection from "../components/SessionInfoSection";
import styles from "../styles/Home.module.css";
import React, { useState } from "react";
import About from "../components/About";
export default function Home() {
  const [page, setPage] = useState("Home");
  const [doc, setDoc] = useState([0]);
  const [sessionName, setSessionName] = useState("");
<<<<<<< HEAD
  const [sessionEmail, setSessionEmail] = useState("");
  const [versions, setVersions] = useState({ antiSMASH: "", RGI: "" });
=======
  const [versions, setVersions] = useState({antiSMASH:"", RGI:""})
>>>>>>> a2f83964999a553538719118c36ba0628b072463
  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen ">
      <div className="relative w-[80vw] h-[80vh] bg-white shadow-xl mx-auto border-1 rounded-xl flex flex-row">
        <Nav page={page} setPage={setPage} />
        {page === "Home" ? (
          <>
            <About />
          </>
        ) : null}

        <UploadSection
          page={page}
          doc={doc}
          setDoc={setDoc}
          sessionName={sessionName}
          setSessionName={setSessionName}
          versions={versions}
          setVersions={setVersions}
<<<<<<< HEAD
          sessionEmail={sessionEmail}
          setSessionEmail={setSessionEmail}
=======
>>>>>>> a2f83964999a553538719118c36ba0628b072463
        />
        <SessionInfoSection page={page} />
      </div>
    </div>
  );
}
