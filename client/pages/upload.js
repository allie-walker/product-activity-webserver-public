// pages/upload.js
import React, { useState } from "react";
import Head from "next/head";
import Nav from "../components/Nav";
import SessionInfoSection from "../components/SessionInfoSection";
import FileComponent from "../components/FileComponent";
import { v4 as uuidv4 } from "uuid"; // at top

export default function Upload() {
  const [page, setPage] = useState("Upload");
  const [sessionName, setSessionName] = useState("");
  const [sessionEmail, setSessionEmail] = useState("");
  const [inputList, setInputList] = useState([
    { id: uuidv4(), antiSmash: null, RX: null },
  ]);
  const [invalid, setInvalid] = useState(false);
  const [rgiVersion, setRgiVersion] = useState("none");
  const [antismashVersion, setAntismashVersion] = useState("none");

  const MEGABYTE = 1024;
  const MAX_SIZE = 100 * MEGABYTE;

  function handleChange(event) {
    const { name, value } = event.target;
    if (name === "RGI") {
      setRgiVersion(value);
      if (value === "none") {
        const clearedList = inputList.map((item) => ({
          ...item,
          RX: null,
        }));
        setInputList(clearedList);
      }
    } else if (name === "antiSMASH") {
      setAntismashVersion(value);
    }
  }

  function readNames(name) {
    const invalidStr = [
      "SELECT",
      "DELETE",
      ";",
      "DROP",
      "TRUNCATE",
      "COMMIT",
      "GRANT ALL",
      "CREATE",
      "REPLACE",
    ];
    return invalidStr.some((v) => name.toUpperCase().includes(v));
  }

  function checkNames() {
    if (!sessionName || readNames(sessionName) || readNames(sessionEmail))
      return true;
    for (const entry of inputList) {
      for (const key of ["antiSmash", "RX"]) {
        const file = entry[key];
        if (key === "antiSmash" && !file) return true;
        if (file && (readNames(file.name) || file.size > MAX_SIZE)) return true;
      }
    }
    return false;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData();
    console.log(inputList);

    if (
      inputList.some((item) => item.RX !== null) &&
      (!rgiVersion || rgiVersion === "none")
    ) {
      return alert("Please select an RGI version when uploading RGI files");
    }

    if (inputList.some((item) => item.RX == null) && rgiVersion !== "none") {
      return alert("Please add associated RGI file, or select none");
    }

    formData.append("rgiVersion", rgiVersion);
    formData.append("antismashVersion", antismashVersion);
    formData.append("sessionName", sessionName);
    formData.append("sessionEmail", sessionEmail);
    formData.append("inputList", JSON.stringify(inputList));

    inputList.forEach((item, index) => {
      if (item.antiSmash) {
        formData.append(`gbkFile_${index}`, item.antiSmash);
      }

      if (item.RX) {
        formData.append(`rgiFile_${index}`, item.RX);
      }
    });

    for (let [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
    }

    try {
      const response = await fetch("http://localhost:3001/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ Upload successful:", data);

      // You can use data to update the UI:
      // setResult(data.prediction) or navigate to a results page
    } catch (error) {
      console.error("❌ Upload failed:", error);
      alert("An error occurred during upload. Please try again.");
    }
  }

  function handleFileChange(event, index) {
    const list = [...inputList];
    list[index][event.target.name] = event.target.files[0];
    setInputList(list);
  }

  function handleDeleteFile(indexToDelete) {
    console.log(indexToDelete);
    setInputList((prevList) =>
      prevList.filter((_, idx) => idx !== indexToDelete)
    );
  }

  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen">
      <div className="relative w-[100vw] h-[100vh] flex flex-row">
        <Nav page={page} setPage={setPage} />
        {page === "Upload" && (
          <div className="flex flex-col w-[70%] lg:w-[55%] overflow-hidden">
            <h1 className="p-5 text-center text-3xl text-slate-800 font-bold">
              Upload Files
            </h1>
            <form className="overflow-y-scroll pb-5" onSubmit={handleSubmit}>
              <div className="flex flex-col items-center">
                <input
                  className="border-2 w-[50%] text-center rounded-sm border-black"
                  type="text"
                  placeholder="Enter session name"
                  value={sessionName}
                  required
                  onChange={(e) => setSessionName(e.target.value)}
                />
                <input
                  className="border-2 w-[50%] text-center rounded-sm border-black my-4"
                  type="text"
                  placeholder="Email (optional)"
                  value={sessionEmail}
                  onChange={(e) => setSessionEmail(e.target.value)}
                />
              </div>

              <div className="flex justify-center my-4 gap-5">
                <button
                  type="button"
                  onClick={() =>
                    setInputList([
                      ...inputList,
                      { id: uuidv4(), antiSmash: null, RX: null },
                    ])
                  }
                  className="bg-green-500 text-white px-4 py-2 rounded"
                >
                  Add Files
                </button>
              </div>

              <div className="flex justify-around">
                <div>
                  <h2>antiSMASH Version</h2>
                  {["4", "5", "6"].map((v) => (
                    <label key={v} className="mr-2">
                      <input
                        type="radio"
                        name="antiSMASH"
                        value={v}
                        onChange={handleChange}
                        checked={antismashVersion === v}
                        required
                      />{" "}
                      {v}
                    </label>
                  ))}
                </div>
                <div>
                  <h2>RGI Version</h2>
                  {["3", "5", "none"].map((v) => (
                    <label key={v} className="mr-2">
                      <input
                        type="radio"
                        name="RGI"
                        value={v}
                        onChange={handleChange}
                        checked={rgiVersion === v}
                      />{" "}
                      {v}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                {inputList.map((item, index) => (
                  <FileComponent
                    rgi={rgiVersion}
                    key={item.id}
                    index={index}
                    handleFileChange={handleFileChange}
                    handleDeleteFile={handleDeleteFile}
                  />
                ))}
              </div>

              <div className="text-center mt-4">
                <button
                  type="submit"
                  className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        )}
        <SessionInfoSection page={page} />
      </div>
    </div>
  );
}
