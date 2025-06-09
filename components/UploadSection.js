
import React, { useRef, useEffect,useState } from "react";
import axios from "axios";
import FormData from 'form-data';
import PropTypes from "prop-types";
import FileComponent from "./FileComponent";


function UploadSection({ page, doc, setDoc, sessionName, versions, setVersions, sessionEmail, setSessionName, formData }) {
  var docNew = [1];
  const MEGABYTE = 1024;
  const MBS = 100;
  const MAX_SIZE = MBS * MEGABYTE;
  const [invalid, setInvalid] = useState(false);
  const [inputList, setInputList] = useState([{ antiSmash: null, RX: null }]);
  function handleChange(event) {
    setVersions((prevVersion) => {
      return {
        ...prevVersion,
        [event.target.name]: event.target.value,
      };
    });
  }
  function handleEvent(event, index) {
    const name = event.target.name;
    const file = event.target.files[0];
    const list = [...inputList];
    list[index][name] = file;
    setInputList(list);
    console.log(index);
    console.log(inputList);
    checkNames();
  }
  
  function readNames(name) {
    if (sessionName.length === 0) {
      setInvalid(true);
      return true;
    }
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
    if (invalidStr.some((v) => name.toUpperCase().includes(v))) {
      console.log(name);
      setInvalid(true);
      return true;
    }
    if (invalidStr.some((v) => name.toUpperCase().includes(v))) {
      setInvalid(true);
      return true;
    }
  }
  
  function checkNames() {
    if (sessionName.length === 0) {
      setInvalid(true);
      return true;
    }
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
    if (invalidStr.some((v) => sessionName.toUpperCase().includes(v))) {
      console.log(sessionName);
      setInvalid(true);
      return true;
    }
    if (invalidStr.some((v) => sessionEmail.toUpperCase().includes(v))) {
      setInvalid(true);
      return true;
    }

    const fileNames = ["antiSmash", "RX"];
    for (let idx = 0; idx < inputList.length; ++idx) {
      for (let jdx = 0; jdx < fileNames.length; ++jdx) {
        if (jdx === 0 && !inputList[idx][fileNames[jdx]]) {
          setInvalid(true);
          return true;
        }
        if (
          inputList[idx][fileNames[jdx]] &&
          invalidStr.some((v) =>
            inputList[idx][fileNames[jdx]].name.toUpperCase().includes(v)
          )
        ) {
          setInvalid(true);
          return true;
        }
        if (
          inputList[idx][fileNames[jdx]] !== null &&
          inputList[idx][fileNames[jdx]].size > MAX_SIZE
        ) {
          setInvalid(true);
          return true;
        }
      }
    }
    setInvalid(false);
    return false;
    // for ()
  }
  
  
  const onSessionChange = async () => {
	  console.log("changing session")
	  console.log(event.target.value)
	  sessionName=event.target.value
	  //formData.append("SessionName", event.target.value)
	  
	  //TODO: get and display info on session!
  }
  
  const onFileChange = async () => {
	  if (!event.target.files?.length) {
      return;
    }
	console.log("adding file to form")
	console.log(event.target.name)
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
        //console.log(`Current progress:`, Math.round((event.loaded * 100) / event.total));
      //},
    //};
	//TODO: check if file is ok
    //const response = await axios.post('/api/submit', formData, config);

    //console.log('response', response.data);
  };
  
  return (
    <div
      className={`${
        page !== "Upload" ? "hidden" : ""
      } flex flex-col w-[70%] lg:w-[55%] overflow-hidden`}
    >
      <h1 className="inline-block p-5 text-center text-3xl ml-0 mt-0 mr-4  text-slate-800 font-bold cursor-pointer">
        <div className="inline ">Upload Documents</div>
      </h1>
	  <form className="overflow-y-scroll pb-5"  action="api/submit" method="POST" encType="multipart/form-data"> 
      <div className="flex justify-center w-full flex-col">
	  
        <input
          className="border-2 w-[50%] text-center rounded-sm border-black m-auto"
          type="text"
          required
		  id="SessionName"
		  name="SessionName"
          placeholder="Enter session name"
          value={sessionName}
          onChange={(e) => {
            setSessionName(e.target.value);
            readNames(e.target.value);
            //find session and display information
          }}
        />

        <input
          className="border-2 w-[50%] text-center rounded-sm border-black mx-auto my-4"
          type="text"
          placeholder="Email (optional)"
          value={sessionEmail}
          onChange={(e) => {
            setSessionEmail(e.target.value);
            readNames(e.target.value);
            //find session and display information
          }}
		  onBlur={onSessionChange}
        />
      </div>
      <div className="mx-auto mb-2 flex flex-col md:flex-row justify-center md:gap-x-10 w-full md:w-[70%]">
        <div
          className="hover:scale-[107%] cursor-pointer mx-auto md:float-left w-[140px] text-center bg-green-500 border-2 rounded-md text-white px-4 inline-block"
          onClick={() => {
             setInputList([...inputList, { antiSmash: null, RX: null }]);
          }}
        >
          Add Files
        </div>
        <div
          className="hover:scale-[107%] cursor-pointer mx-auto md:float-right w-[140px] text-center bg-red-500 border-2 rounded-md text-white px-4 inline-block"
          onClick={() => {
            if (inputList.length > 1) {
              setInputList([...inputList].slice(0, -1));
            }
          }}
        >
          Remove Files
        </div>
      </div>
      <div className="text-center w-full flex flex-row justify-center">
        <div className="w-[40%] mx-auto flex flex-col">
          <div>Genbank Files</div>
          <div>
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
        </div>
        <div className="w-[40%] mx-auto flex flex-col">
          <div>RX Files</div>
          <div>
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
      </div>
	  </form>
      <form className="overflow-y-scroll pb-5">
        <div className="mt-5 w-[90%] mx-auto flex flex-col">
          {inputList.map((k, index) => {
            return <FileComponent handleEvent={handleEvent} index={index} />;
          })}
        </div>

        <div className="w-full text-center">
          <input
            className="hover:scale-[107%] cursor-pointer text-center mx-auto px-4 bg-black border-2 rounded-md text-white"
            type="submit"
            disabled={invalid}
          ></input>
        </div>
      </form>
    </div>
  );
}
  
  // return (



      // <div className="text-center w-full flex flex-row justify-center">
        // <div className="w-[40%] mx-auto flex flex-col">
          // Genbank Files
          // {doc.map((k, index) => {
              // return (
                // <div className="my-4 mx-auto">
                  // <input
                    // className="w-[70%]"
					// required
                    // name={'gbkFile_' + index}
                    // required
                    // type="file"
                    // accept=".gbk"
                  // ></input>
                  // </div>
              // );
            // })}
          // <div>
            // <h1>antiSMASH Version</h1>
            // <div
              // className="flex justify-between space-x-0.5 max-w-100px mx-auto"
              // onChange={handleChange}
            // >
              // <label>
                // <input
                  // type="radio"
                  // name="antiSMASH"
                  // value="4"
                  // className="mr-1"
                // />
                // 4
              // </label>
              // <label>
                // <input
                  // type="radio"
                  // name="antiSMASH"
                  // value="5"
                  // className="mr-1"
                // />
                // 5
              // </label>
              // <label>
                // <input
                  // type="radio"
                  // name="antiSMASH"
                  // value="6"
                  // className="mr-1"
                // />
                // 6
              // </label>
            // </div>
          // </div>
        // </div>
		
        //<div className="w-[40%] mx-auto flex flex-col">
         // <div>RX Files</div>
          //<div>
            //<h1>RGI Version</h1>
            //{doc.map((k) => (
             // <div className="m-4 mx-auto">
             //))}
			 
				//  <input className="w-[70%]" type="file" accept=".txt" name={'rgiFile_' + k}   />
              //</div>
              //<label>
               // <input type="radio" name="RGI" value="3" className="mr-1" />
              //</label>
             // <label>
               // <input type="radio" name="RGI" value="5" className="mr-1" />
              //</label>
              //<label>
                //<input type="radio" name="RGI" value="none" className="mr-1" />
                //none
              //</label>
            //</div>

          //</div>
        //</div>
      //</div>
      //<form className="overflow-y-scroll pb-5">
        //<div className="mt-5 w-[90%] mx-auto flex flex-col">
          //{inputList.map((k, index) => {
            //return <FileComponent handleEvent={handleEvent} index={index} />;
          //})}
        //</div>

        //<div className="w-full text-center">
          //<input
            //className="hover:scale-[107%] cursor-pointer text-center mx-auto px-4 bg-black border-2 rounded-md text-white"
            //type="submit"

			//onClick={onFormSubmit}
			//onClick={
				
				//let formData = new FormData();
			//}
            //disabled={
              //doc.reduce(function (a, b) {
                //return a + b;
              //}, 0) *
              //docNew.reduce(function (a, b) {
				//console.log("HERE2")
                //return a + b;
              //})
            //}

          //></input>
        //</div>
      //</form>
    //</div>
  //);
//}

//function handleFileUpload(e){
	//console.log(event.target.value);
//}
export default UploadSection;
