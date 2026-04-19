// pages/upload.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import FileComponent from "../components/FileComponent";
import AuthModal from "./AuthModal";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config/api";
import { v4 as uuidv4 } from "uuid"; // at top

export default function Upload({ setResult = () => {}, setSessionInfo = () => {} }) {
  const navigate = useNavigate();
  const { isLoggedIn, token, email } = useAuth();
  const [sessionName, setSessionName] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [inputList, setInputList] = useState([
    { id: uuidv4(), antiSmash: null, RX: null },
  ]);
  const [invalid, setInvalid] = useState(false);
  const [rgiVersion, setRgiVersion] = useState("none");
  const [antismashVersion, setAntismashVersion] = useState("5");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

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
    if (!sessionName || readNames(sessionName))
      return true;
    // Check all items except the last one (which should be blank)
    for (let i = 0; i < inputList.length - 1; i++) {
      const entry = inputList[i];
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

    // Check all except last blank file
    const filesToSubmit = inputList.slice(0, -1);

    if (filesToSubmit.length === 0) {
      setError("Please upload at least one file");
      return;
    }

    if (
      filesToSubmit.some((item) => item.RX !== null) &&
      (!rgiVersion || rgiVersion === "none")
    ) {
      setError("Please select an RGI version when uploading RGI files");
      return;
    }

    if (filesToSubmit.some(item => item.antiSmash == null)) {
      setError("Please upload all required antiSMASH files");
      return;
    }

    if (filesToSubmit.some((item) => item.RX == null) && rgiVersion !== "none") {
      setError("Please add associated RGI file, or select none");
      return;
    }

    setShowConfirmModal(true);
  }

  async function proceedWithSubmit() {
    const formData = new FormData();
    // Use all except the last blank file
    const filesToSubmit = inputList.slice(0, -1);
    console.log(filesToSubmit);
    setError("");
    setShowConfirmModal(false);

    formData.append("rgiVersion", rgiVersion);
    formData.append("antismashVersion", antismashVersion);
    formData.append("sessionName", sessionName);
    formData.append("sessionEmail", email || "noemail@example.com");
    formData.append("isPrivate", isPrivate);
    if (token) {
      formData.append("authToken", token);
    }
    formData.append("inputList", JSON.stringify(filesToSubmit));

    filesToSubmit.forEach((item, index) => {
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

    setIsLoading(true);
    
    // Start session info and timer immediately
    setSessionInfo({
      sessionName: sessionName,
      files: filesToSubmit.map(item => ({ fileName: item.antiSmash?.name || 'Unknown' })),
      startTime: new Date(),
      isPrivate: isPrivate,
      isLoading: true,
      result: null,
    });

    try {
      const response = await fetch(`${API_URL}/upload`, {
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
      
      // Update session info with the result data
      setSessionInfo(prevInfo => ({
        ...prevInfo,
        files: data.data.files || [],
        isLoading: false,
        result: data.data,
      }));
      
      // Clear the form
      setSessionName("");
      setInputList([{ id: uuidv4(), antiSmash: null, RX: null }]);
      setAntismashVersion("5");
      setRgiVersion("none");
      
      setIsLoading(false);
    } catch (error) {
      console.error(" Upload failed:", error);
      setError("An error occurred during upload. Please try again.");
      setIsLoading(false);
      
      // Stop the timer and update session info with error state
      setSessionInfo(prevInfo => ({
        ...prevInfo,
        isLoading: false,
      }));
    }
  }

  function handleFileChange(event, index) {
    const list = [...inputList];
    list[index][event.target.name] = event.target.files[0];
    setInputList(list);
    
    // If this is the last item and a file was added, create a new blank one
    if (index === list.length - 1 && event.target.files[0]) {
      setInputList([...list, { id: uuidv4(), antiSmash: null, RX: null }]);
    }
  }

  function handleDeleteFile(indexToDelete) {
    console.log(indexToDelete);
    // Prevent deletion of the last (empty) file component
    if (indexToDelete === inputList.length - 1) {
      return;
    }
    setInputList((prevList) =>
      prevList.filter((_, idx) => idx !== indexToDelete)
    );
  }

  return (
    <div className="flex flex-col w-[70%] lg:w-[55%] overflow-hidden mx-auto">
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
        </div>

       

        <div className="flex justify-center gap-10 mt-5">
          <div className="flex flex-col items-center">
            <h2 className="text-xl font-bold mb-4">antiSMASH Version</h2>
            <div className="flex gap-4">
              {["4", "5", "6", "8"].map((v) => (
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

        <div className="mt-6 flex justify-center">
          <div className="flex flex-col gap-3">
            {inputList.map((item, index) => (
              <FileComponent
                key={item.id}
                index={index}
                handleFileChange={handleFileChange}
                handleDeleteFile={handleDeleteFile}
                rgi={rgiVersion}
                isLastItem={index === inputList.length - 1}
              />
            ))}
          </div>
        </div>

         {/* Login Status and Privacy Toggle */}
        <div className="flex justify-center mt-4">
          <div className="w-[50%] bg-blue-50 border border-blue-200 rounded p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                {isLoggedIn ? (
                  <p className="text-sm text-green-700 font-medium">✓ Logged in as {email}</p>
                ) : (
                  <div>
                    <p className="text-sm text-gray-700 font-medium">Not Logged In</p>
                    <p className="text-xs text-gray-600 mt-1">Results will be public</p>
                  </div>
                )}
              </div>
              {!isLoggedIn && (
                <button
                  type="button"
                  onClick={() => setShowAuthModal(true)}
                  className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                  Login
                </button>
              )}
            </div>
            
            {isLoggedIn && (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">
                  Make results private (only you can see)
                </span>
              </label>
            )}
          </div>
        </div>


        <div className="text-center mt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? "Processing..." : "Submit For Prediction"}
          </button>
        </div>
      </form>

      {/* Confirm Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center max-w-sm">
            <h2 className="text-xl font-bold mb-4">Confirm Submission</h2>
            <p className="text-gray-700 mb-6">Are you sure you want to submit these files for prediction?</p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={proceedWithSubmit}
                className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Notification */}
      {error && (
        <div className="fixed bottom-6 right-6 bg-red-500 text-white p-4 rounded-lg shadow-lg flex items-start justify-between gap-4 max-w-sm">
          <p className="text-sm">{error}</p>
          <button
            onClick={() => setError("")}
            className="text-white font-bold text-lg hover:text-red-200"
          >
            ×
          </button>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
}
