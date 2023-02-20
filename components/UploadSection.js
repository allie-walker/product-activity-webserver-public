import React, { useState } from "react";

function UploadSection({
  page,
  doc,
  setDoc,
  sessionName,
  setSessionName,
  versions,
  setVersions,
  sessionEmail,
  setSessionEmail,
}) {
  var docNew = [1];

  function handleChange(event) {
    setVersions((prevVersion) => {
      return {
        ...prevVersion,
        [event.target.name]: event.target.value,
      };
    });
  }

  return (
    <div
      className={`${
        page !== "Upload" ? "hidden" : ""
      } flex flex-col w-[70%] lg:w-[55%] overflow-hidden`}
    >
      <h1 className="inline-block p-5 text-center text-3xl ml-0 mt-0 mr-4 mb-4 text-slate-800 font-bold cursor-pointer">
        <div className="inline ">Upload Documents</div>
      </h1>
      <div className="flex justify-center w-full">
        <input
          className="border-2 w-[50%] text-center rounded-sm m-4 border-black"
          type="text"
          required
          placeholder="Enter session name"
          value={sessionName}
          onChange={(e) => {
            setSessionName(e.target.value);
            //find session and display information
          }}
        />
      </div>
      <div className="flex justify-center w-full">
        <input
          className="border-2 w-[50%] text-center rounded-sm mx-auto my-2 border-black"
          type="text"
          placeholder="Email (Optional):"
          value={sessionEmail}
          onChange={(e) => {
            setSessionEmail(e.target.value);
            //find session and display information
          }}
        />
      </div>
      <form className="overflow-y-scroll pb-5">
        <div className="mx-auto flex flex-col md:flex-row justify-center md:gap-x-10 w-full md:w-[70%]">
          <div
            className="hover:scale-[107%] cursor-pointer mx-auto md:float-left w-[140px] text-center bg-green-500 border-2 rounded-md text-white px-4 inline-block"
            onClick={() => {
              setDoc([...doc, 1]);
            }}
          >
            Add Files
          </div>
          <div
            className="hover:scale-[107%] cursor-pointer mx-auto md:float-right w-[140px] text-center bg-red-500 border-2 rounded-md text-white px-4 inline-block"
            onClick={() => {
              if (doc.length > 1) {
                setDoc([...doc].slice(0, -1));
              }
            }}
          >
            Remove Files
          </div>
        </div>

        <div className="mt-5 w-full flex flex-row">
          <div className="text-center mx-auto">
            <h1 className="font-bold">GenBank Files</h1>
            <h1>antiSMASH Version</h1>
            <div
              className="flex justify-between space-x-0.5 max-w-100px mx-auto"
              onChange={handleChange}
            >
              <label>
                <input
                  type="radio"
                  name="antiSMASH"
                  value="4"
                  className="mr-1"
                />
                4
              </label>
              <label>
                <input
                  type="radio"
                  name="antiSMASH"
                  value="5"
                  className="mr-1"
                />
                5
              </label>
              <label>
                <input
                  type="radio"
                  name="antiSMASH"
                  value="6"
                  className="mr-1"
                />
                6
              </label>
            </div>
            {doc.map((k, index) => {
              return (
                <div className="my-4 mx-auto">
                  <input
                    className="w-[70%]"
                    key={"/" + index + "/gen"}
                    required
                    type="file"
                    accept=".gbk"
                    onChange={(e) => {
                      if (!e.target?.files[0]?.name.includes(".gbk")) {
                        if (typeof e.target?.files[0]?.name !== undefined) {
                          let docnew = [...doc];
                          docnew[index] = 1;
                          setDoc(docnew);
                        }
                      } else {
                        let docnew = [...doc];
                        docnew[index] = 0;
                        setDoc(docnew);
                      }
                    }}
                  ></input>
                </div>
              );
            })}

            <h1>antiSMASH Version</h1>
            <div
              className="flex justify-between space-x-0.5 max-w-100px mx-auto"
              onChange={handleChange}
            >
              <label>
                <input
                  type="radio"
                  name="antiSMASH"
                  value="4"
                  className="mr-1"
                />
                4
              </label>
              <label>
                <input
                  type="radio"
                  name="antiSMASH"
                  value="5"
                  className="mr-1"
                />
                5
              </label>
              <label>
                <input
                  type="radio"
                  name="antiSMASH"
                  value="6"
                  className="mr-1"
                />
                6
              </label>
            </div>
          </div>

          <div className="text-center mx-auto">
            <h1 className="font-bold">RX Files</h1>
            <h1>RGI Version</h1>
            <div
              className="flex justify-between space-x-0.5 max-w-135px mx-auto"
              onChange={handleChange}
            >
              <label>
                <input type="radio" name="RGI" value="3" className="mr-1" />3
              </label>
              <label>
                <input type="radio" name="RGI" value="5" className="mr-1" />5
              </label>
              <label>
                <input type="radio" name="RGI" value="none" className="mr-1" />
                none
              </label>
            </div>
            {doc.map((k, index) => (
              <div className="m-4 mx-auto">
                <input
                  className="w-[70%]"
                  key={"/" + index + "/rx"}
                  type="file"
                  accept=".txt"
                  onChange={(e) => {
                    console.log(e.target?.files[0]?.name);
                  }}
                ></input>
              </div>
            ))}

            <h1>RGI Version</h1>
            <div
              className="flex justify-between space-x-0.5 max-w-135px mx-auto"
              onChange={handleChange}
            >
              <label>
                <input type="radio" name="RGI" value="3" className="mr-1" />3
              </label>
              <label>
                <input type="radio" name="RGI" value="5" className="mr-1" />5
              </label>
              <label>
                <input type="radio" name="RGI" value="none" className="mr-1" />
                none
              </label>
            </div>
          </div>
        </div>

        <div className="w-full text-center">
          <input
            className="hover:scale-[107%] cursor-pointer text-center mx-auto px-4 bg-black border-2 rounded-md text-white"
            type="submit"
            disabled={
              doc.reduce(function (a, b) {
                return a + b;
              }, 0) *
              docNew.reduce(function (a, b) {
                return a + b;
              })
            }
          ></input>
        </div>
      </form>
    </div>
  );
}

export default UploadSection;
