// pages/upload.js
import React, { useState } from "react";
import Head from "next/head";
import Nav from "../components/Nav";
import SessionInfoSection from "../components/SessionInfoSection";
import FileComponent from "../components/FileComponent";

export default function Upload() {
  const [page, setPage] = useState("Upload");
  const [sessionName, setSessionName] = useState("");
  const [sessionEmail, setSessionEmail] = useState("");
  const [versions, setVersions] = useState({ antiSMASH: "", RGI: "" });
  const [inputList, setInputList] = useState([{ antiSmash: null, RX: null }]);
  const [invalid, setInvalid] = useState(false);

  const MEGABYTE = 1024;
  const MAX_SIZE = 100 * MEGABYTE;

  function handleChange(event) {
    setVersions((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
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

    const rgiVersion =
      document.querySelector('input[name="RGI"]:checked')?.value || "";
    const antiSMASHVersion =
      document.querySelector('input[name="antiSMASH"]:checked')?.value || "";

    if (
      inputList.some((item) => item.RX !== null) &&
      (!rgiVersion || rgiVersion === "none")
    ) {
      return alert("Please select an RGI version when uploading RGI files");
    }

    formData.append("rgiVersion", rgiVersion);
    formData.append("antismashVersion", antiSMASHVersion);
    formData.append("sessionName", sessionName);
    formData.append("sessionEmail", sessionEmail);
    formData.append("inputList", JSON.stringify(inputList));
    // TODO: append actual files if needed

    // Example: send to /api/upload
    // await fetch("/api/upload", { method: "POST", body: formData });
    console.log("Submitted", formData);
  }

  function handleEvent(event, index) {
    const list = [...inputList];
    list[index][event.target.name] = event.target.files[0];
    setInputList(list);
  }

  //formData.append(event.target.name, event.target.files[0])
  //TODO: check if file is ok?
  //TODO: check if file already exists

  //Array.from(event.target.files).forEach((file) => {
  //console.log(event.target.name)
  //console.log(event)
  //TODO: Figure out how to get index here
  //formData.append(event.target.name, file);
  //formData.append("test", "test!");
  //console.log(formData)
  //});
  //formRef.current?.reset();
  //console.log("ONCHANGE CALLED")
  //const config = {
  //headers: { 'content-type': 'multipart/form-data' },
  //onUploadProgress: (event) => {
  //console.log(Current progress:, Math.round((event.loaded * 100) / event.total));
  //},
  //};
  //TODO: check if file is ok
  //const response = await axios.post('/api/submit', formData, config);

  //console.log('response', response.data);

  return (
    <div className="font-inter w-screen flex flex-col justify-center h-screen">
      <div className="relative w-[80vw] h-[80vh] bg-white shadow-xl mx-auto border-1 rounded-xl flex flex-row">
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
                    setInputList([...inputList, { antiSmash: null, RX: null }])
                  }
                  className="bg-green-500 text-white px-4 py-2 rounded"
                >
                  Add Files
                </button>
                <button
                  type="button"
                  onClick={() =>
                    inputList.length > 1 && setInputList(inputList.slice(0, -1))
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Remove Files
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
                      />{" "}
                      {v}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                {inputList.map((_, index) => (
                  <FileComponent
                    key={index}
                    handleEvent={handleEvent}
                    index={index}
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
