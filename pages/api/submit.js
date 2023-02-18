const express = require("express");
const app = express();
const path = require('path');
import formidable from 'formidable';
var bodyParser = require('body-parser');
var fs = require('fs');
const {spawn} = require('child_process');

export const config = {
  api: {
    bodyParser: false,
  },
};

app.use(bodyParser.urlencoded({ extended: true }));

import nextConnect from 'next-connect';
import multer from 'multer';





// Process a POST request
export default function handler(req, res){
  console.log("POSTING")
  console.log(req.body)
  const form = new formidable.IncomingForm();
  const uploadFolder = path.join("public", "uploads"); //TODO: change this to be specific for session
  form.uploaddir = uploadFolder;
  form.uploadDir = uploadFolder;
  form.multiples = true;
  form.maxFileSize = 50 * 1024 * 1024; // 5MB
  //form.on('fileBegin', function(name, file) {
	  //console.log("filebegin")
            //rename the incoming file to the file's name
                //file.path = (file.path, form.uploadDir + "/" + file.name);
        //});
	//form.on('file', function(field, file) {
		//console.log("onfile")
		//console.log(file.path)
		//console.log(file)
		//console.log(file.originalFilename)
            //rename the incoming file to the file's name
                //fs.rename(file.path, form.uploadDir + "/" + file.originalFilename,() =>{console.log("File Renamed")});
        //});

		
  console.log(form)
  console.log("parsing2")
  form.parse(req, async (err, fields, files) => {
  console.log("inside_parse")
  console.log(fields);
  //console.log(files);
  //console.log(files['gbkFile_0']);
  let num_gbks = 0;
  let gbk_rgi_match = {} //replace this with database eventually!
  for(let f_label in files){
	  console.log(f_label)
	  //console.log(files[f_label].filepath)
	  console.log(files[f_label].originalFilename)
	  //console.log(form.uploadDir + "/" + files[f_label].originalFilename)
	  //TODO: fix this to add files to database
	  if(files[f_label].originalFilename.length > 0){
	  fs.rename(files[f_label].filepath, form.uploadDir + "/" + fields["SessionName"] + "_" +files[f_label].originalFilename,() =>{console.log("File Renamed")});
	  }else{
		  fs.unlink(files[f_label].filepath, ()=>{console.log("File Renamed")})
	  }
	  
	  if(f_label.includes("gbk")){
		  num_gbks++;
		  let index = f_label.substring(f_label.indexOf("_")+1,f_label.length);
		  let rgi_file = files["rgiFile_"+index];
		  if(rgi_file.originalFilename.length > 0){
			  //run ML with both files
			  console.log("both gbk and rgi file")
			  //TODO: get versions from radial buttons and dropdown and use
		  }
		  else{
			  //run ML with just genbank file
			  console.log("gbk file only")
			  console.log(form.uploadDir) //+ "/"+fields["SessionName"] + "_" +files[f_label].originalFilename]
			  const pythonProcess = spawn('python',["cluster_function_prediction.py", "--antismash_version 4", form.uploadDir + "/"+fields["SessionName"] + "_" +files[f_label].originalFilename]);
			  pythonProcess.stdout.on('data', (data) => {
				// Do something with the data returned from python script
				console.log(data.toString())
			  });
			  //TODO: get versions from radial buttons and dropdown and use
		  }
	  }
	  
  };
  
  if (err) {
    console.log("Error parsing the files");
    res.status(400).json({
      status: "Fail",
      message: "There was an error parsing the files",
      error: err,
    });
	return;
  }
  });
  console.log("doneparsing")
  //const SessionName = req.body["SessionName"]
  //console.log(SessionName)
  //console.log(req.body)
  /*const SessionName = req.body["SessionName"]
  const NumFiles = req.body["NumFiles"]
  console.log(SessionName)
  
  
  
  

  
  //const upload = multer({
  //storage: multer.diskStorage({
    //destination: './public/uploads',
    //filename: (req, file, cb) => cb(null, file.originalname),
  //}),
  //});

  // Returns middleware that processes multiple files sharing the same field name.
  //const uploadMiddleware1 = upload.array('gbkFile_1');
  
  // Adds the middleware to Next-Connect
  //apiRoute.use(uploadMiddleware1);*/
  

  res.status(200).json({ data: 'success' });
  return;
};



//export const config = {
  //api: {
    //bodyParser: false, // Disallow body parsing, consume as stream
  //},
//};



/*
export default function handler(req, res) {
  // Get data submitted in request's body.
  const body = req.body
  console.log("HERE!")

  // Optional logging to see the responses
  // in the command line where next.js app is running.
  //console.log('body: ', body)
  //console.log('req: ', req)
  //console.log('res: ', res)
  //console.log(body.doc)

  // Guard clause checks for first and last name,
  // and returns early if they are not found
  //if (!body.SessionName) {
    // Sends a HTTP bad request error code
    //return res.status(400).json({ data: 'SessionName or last name not found' })
  //}

  // Found the name.
  // Sends a HTTP success code
  res.status(200).json({ data: `${body.SessionName}` })
}*/
