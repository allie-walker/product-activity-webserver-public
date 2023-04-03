import React, { useRef, useEffect } from "react";
import axios from "axios";
import FormData from 'form-data';
import PropTypes from "prop-types";


function UploadSection({ page, doc, setDoc, sessionName, setSessionName, formData }) {
  var docNew = [1];

  
  
  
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
      <h1 className="inline-block p-5 text-center text-3xl ml-0 mt-0 mr-4 mb-4 text-slate-800 font-bold cursor-pointer">
        <div className="inline ">Upload Documents</div>
      </h1>
      
      <form className="overflow-y-scroll pb-5"  action="api/submit" method="POST" encType="multipart/form-data"> 
	    <div className="flex justify-center w-full">
        <input
          className="border-2 w-[50%] text-center rounded-sm m-4 border-black"
          type="text"
          required
		  id="SessionName"
		  name="SessionName"
          placeholder="Enter session name"
          value={sessionName}
          onChange={(e) => {
            setSessionName(e.target.value);
          }}
		  onBlur={onSessionChange}
        />
      </div>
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
            GenBank Files
            {doc.map((k, index) => {
              return (
                <div className="my-4 mx-auto">
                  <input
                    className="w-[70%]"
					required
                    name={'gbkFile_' + index}
                    required
                    type="file"
                    accept=".gbk"
                  ></input>
                </div>
              );
            })}
          </div>

          <div className="text-center mx-auto">
            RGI Files
            {doc.map((k) => (
              <div className="m-4 mx-auto">
				  <input className="w-[70%]" type="file" accept=".txt" name={'rgiFile_' + k}   />
              </div>
            ))}
          </div>
        </div>

        <div className="w-full text-center">
          <input
            className="hover:scale-[107%] cursor-pointer text-center mx-auto px-4 bg-black border-2 rounded-md text-white"
            type="submit"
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
          ></input>
        </div>
      </form>
    </div>
  );
}

function handleFileUpload(e){
	console.log(event.target.value);
}
export default UploadSection;
