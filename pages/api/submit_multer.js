const express = require("express");
const app = express();
const path = require('path');
import formidable from 'formidable';
var bodyParser = require('body-parser');


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

import nextConnect from 'next-connect';
import multer from 'multer';




// Returns a Multer instance that provides several methods for generating 
// middleware that process files uploaded in multipart/form-data format.
const upload = multer({
  storage: multer.diskStorage({
    destination: './public/uploads',
    filename: (req, file, cb) => cb(null, file.originalname),
  }),
  });



const apiRoute = nextConnect({
  // Handle any other HTTP method
  onNoMatch(req, res) {
    res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  },
});

// Returns middleware that processes multiple files sharing the same field name.
 const uploadMiddleware = upload.array('gbkFile_0');
 //const uploadMiddleware1 = upload.array('gbkFile_1');

// Adds the middleware to Next-Connect
apiRoute.use(uploadMiddleware);
//apiRoute.use(uploadMiddleware1);

// Process a POST request
apiRoute.post((req, res) => {
  console.log("POSTING")
  console.log(req.body)
  const SessionName = req.body["SessionName"]
  const NumFiles = req.body["NumFiles"]
  console.log(SessionName)
  const form = new formidable.IncomingForm();
  const uploadFolder = path.join(__dirname, "public", "upload"); //TODO: change this to be specific for session
  form.uploaddir = uploadFolder;
  form.uploadDir = uploadFolder;
  form.multiples = true;
  form.maxFileSize = 50 * 1024 * 1024; // 5MB
  console.log(form)
  console.log("parsing2")
  form.parse(req, async (err, fields, files) => {
  console.log("inside_parse")
  console.log(fields);
  console.log(files);
  if (err) {
    console.log("Error parsing the files");
    return res.status(400).json({
      status: "Fail",
      message: "There was an error parsing the files",
      error: err,
    });
  }
});
  
  //const upload = multer({
  //storage: multer.diskStorage({
    //destination: './public/uploads',
    //filename: (req, file, cb) => cb(null, file.originalname),
  //}),
  //});

  // Returns middleware that processes multiple files sharing the same field name.
  //const uploadMiddleware1 = upload.array('gbkFile_1');
  
  // Adds the middleware to Next-Connect
  //apiRoute.use(uploadMiddleware1);
  

  res.status(200).json({ data: 'success' });
});

export default apiRoute;


//export const config = {
  //api: {
    //bodyParser: false, // Disallow body parsing, consume as stream
  //},
//};

function processIncomingURLData(URLData) {
	console.log(URLData)
	let data = URLData.split("?")[1]
	var data_dict = {}
	var temp_str = data.substring(data.indexOf("SessionName=") + 12,data.length)
	data_dict["SessionName"] = temp_str.substring(0,temp_str.indexOf("&"))//data.split("SessionName")[1].split("=")[1].split("&")[0]
	temp_str = temp_str.substring(temp_str.indexOf("&")+1,temp_str.length)
	var num_files = 0
	var gbk_filename = ""
	var rgi_filename = ""
	while(temp_str.includes("gbk")){
		var temp_str = temp_str.substring(temp_str.indexOf("=") + 1,temp_str.length)
		var gbk_filename = temp_str.substring(0,temp_str.indexOf("&"))
		var temp_str = temp_str.substring(temp_str.indexOf("=") + 1,temp_str.length)
		var rgi_filename = temp_str.substring(0,temp_str.indexOf("&"))
		temp_str = temp_str.substring(temp_str.indexOf("&")+1,temp_str.length)
		data_dict["gbkFile_" + num_files] = gbk_filename
		data_dict["rgiFile_" + num_files] = rgi_filename
		num_files++
	}
	console.log(data_dict)
	console.log("LALALA")
	return(data_dict)
}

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
