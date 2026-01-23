// pages/upload.js
import React, { useState } from "react";
import FileComponent from "../components/FileComponent";
import { v4 as uuidv4 } from "uuid"; // at top

export default function Upload({ setResult = () => {} }) {
  const [sessionName, setSessionName] = useState("");
  const [sessionEmail, setSessionEmail] = useState("");
  const [inputList, setInputList] = useState([
    { id: uuidv4(), antiSmash: null, RX: null },
  ]);
  const [invalid, setInvalid] = useState(false);
  const [rgiVersion, setRgiVersion] = useState("none");
  const [antismashVersion, setAntismashVersion] = useState("5");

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
      const response = await fetch("http://localhost:3000/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log(" Upload successful:", data);

      console.log("Results:", data.data);
      // Pass the entire prediction object with files array
      setResult(data.data);
    } catch (error) {
      console.error(" Upload failed:", error);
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


        <div className="flex justify-center gap-10 mt-5">
          <div className="flex flex-col items-center">
            <h2 className="text-xl font-bold mb-4">antiSMASH Version</h2>
            <div className="flex gap-4">
              {["4", "5", "6"].map((v) => (
                <label key={v} className="flex items-center">
                  <input
                    type="radio"
                    name="antiSMASH"
                    value={v}
                    onChange={handleChange}
                    checked={antismashVersion === v}
                    required
                  />{" "}
                  <span className="ml-2">{v}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <h2 className="text-xl font-bold mb-4">RGI Version</h2>
            <div className="flex gap-4">
              {["3", "5", "none"].map((v) => (
                <label key={v} className="flex items-center">
                  <input
                    type="radio"
                    name="RGI"
                    value={v}
                    onChange={handleChange}
                    checked={rgiVersion === v}
                  />{" "}
                  <span className="ml-2">{v}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-10">
          <div className="flex flex-col items-center">
            <div className="flex flex-col gap-3 w-[180px]">
              {inputList.map((item, index) => (
                <div key={item.id}>
                  <input
                    className="hidden"
                    id={`antiSmash-${index}`}
                    name="antiSmash"
                    onChange={(e) => handleFileChange(e, index)}
                    required
                    type="file"
                    accept=".gbk"
                  />
                  <label
                    htmlFor={`antiSmash-${index}`}
                    className="text-center w-[180px] truncate text-gray-400 hover:text-gray-600 cursor-pointer block"
                  >
                    Select antiSMASH file
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex flex-col gap-3 w-[180px]">
              {inputList.map((item, index) => (
                <div key={item.id}>
                  {rgiVersion === "none" || rgiVersion === "" ? (
                    <div className="text-center text-gray-400">No RGI version</div>
                  ) : (
                    <>
                      <input
                        className="hidden"
                        id={`rgi-${index}`}
                        name="RX"
                        onChange={(e) => handleFileChange(e, index)}
                        type="file"
                        accept=".txt"
                      />
                      <label
                        htmlFor={`rgi-${index}`}
                        className="text-center w-[180px] truncate text-gray-400 hover:text-gray-600 cursor-pointer block"
                      >
                        Select RGI file
                      </label>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {inputList.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleDeleteFile(index)}
                className="bg-red-500 hover:bg-red-600 text-white font-bold w-8 h-8 flex items-center justify-center rounded"
                title="Delete"
              >
                ×
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center my-4 gap-5 mt-6">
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

        <div className="text-center mt-4">
          <button
            type="submit"
            className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
          >
            Submit For Prediction
          </button>
        </div>
      </form>
    </div>
  );
}
