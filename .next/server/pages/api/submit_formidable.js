"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/api/submit_formidable";
exports.ids = ["pages/api/submit_formidable"];
exports.modules = {

/***/ "body-parser":
/*!******************************!*\
  !*** external "body-parser" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("body-parser");

/***/ }),

/***/ "express":
/*!**************************!*\
  !*** external "express" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("express");

/***/ }),

/***/ "formidable":
/*!*****************************!*\
  !*** external "formidable" ***!
  \*****************************/
/***/ ((module) => {

module.exports = require("formidable");

/***/ }),

/***/ "multer":
/*!*************************!*\
  !*** external "multer" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("multer");

/***/ }),

/***/ "next-connect":
/*!*******************************!*\
  !*** external "next-connect" ***!
  \*******************************/
/***/ ((module) => {

module.exports = import("next-connect");;

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ "(api)/./pages/api/submit_formidable.js":
/*!****************************************!*\
  !*** ./pages/api/submit_formidable.js ***!
  \****************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var formidable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! formidable */ \"formidable\");\n/* harmony import */ var formidable__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(formidable__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_connect__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next-connect */ \"next-connect\");\n/* harmony import */ var multer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! multer */ \"multer\");\n/* harmony import */ var multer__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(multer__WEBPACK_IMPORTED_MODULE_2__);\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([next_connect__WEBPACK_IMPORTED_MODULE_1__]);\nnext_connect__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\nconst express = __webpack_require__(/*! express */ \"express\");\nconst app = express();\nconst path = __webpack_require__(/*! path */ \"path\");\nvar bodyParser = __webpack_require__(/*! body-parser */ \"body-parser\");\napp.use(bodyParser.urlencoded({\n    extended: true\n}));\nconst apiRoute = (0,next_connect__WEBPACK_IMPORTED_MODULE_1__[\"default\"])({\n    // Handle any other HTTP method\n    onNoMatch (req, res) {\n        res.status(405).json({\n            error: `Method '${req.method}' Not Allowed`\n        });\n    }\n});\n// Process a POST request\napiRoute.post((req, res)=>{\n    console.log(\"POSTING\");\n    console.log(req.body);\n    /*const SessionName = req.body[\"SessionName\"]\r\n  const NumFiles = req.body[\"NumFiles\"]\r\n  console.log(SessionName)\r\n  const form = new formidable.IncomingForm();\r\n  const uploadFolder = path.join(__dirname, \"public\", \"upload\"); //TODO: change this to be specific for session\r\n  form.uploaddir = uploadFolder;\r\n  form.uploadDir = uploadFolder;\r\n  form.multiples = true;\r\n  form.maxFileSize = 50 * 1024 * 1024; // 5MB\r\n  console.log(form)\r\n  console.log(\"parsing2\")\r\n  form.parse(req, async (err, fields, files) => {\r\n  console.log(\"inside_parse\")\r\n  console.log(fields);\r\n  console.log(files);\r\n  if (err) {\r\n    console.log(\"Error parsing the files\");\r\n    return res.status(400).json({\r\n      status: \"Fail\",\r\n      message: \"There was an error parsing the files\",\r\n      error: err,\r\n    });\r\n  }\r\n});\r\n  \r\n  //const upload = multer({\r\n  //storage: multer.diskStorage({\r\n    //destination: './public/uploads',\r\n    //filename: (req, file, cb) => cb(null, file.originalname),\r\n  //}),\r\n  //});\r\n\r\n  // Returns middleware that processes multiple files sharing the same field name.\r\n  //const uploadMiddleware1 = upload.array('gbkFile_1');\r\n  \r\n  // Adds the middleware to Next-Connect\r\n  //apiRoute.use(uploadMiddleware1);*/ res.status(200).json({\n        data: 'success'\n    });\n});\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (apiRoute);\n//export const config = {\n//api: {\n//bodyParser: false, // Disallow body parsing, consume as stream\n//},\n//};\nfunction processIncomingURLData(URLData) {\n    console.log(URLData);\n    let data = URLData.split(\"?\")[1];\n    var data_dict = {};\n    var temp_str = data.substring(data.indexOf(\"SessionName=\") + 12, data.length);\n    data_dict[\"SessionName\"] = temp_str.substring(0, temp_str.indexOf(\"&\")) //data.split(\"SessionName\")[1].split(\"=\")[1].split(\"&\")[0]\n    ;\n    temp_str = temp_str.substring(temp_str.indexOf(\"&\") + 1, temp_str.length);\n    var num_files = 0;\n    var gbk_filename = \"\";\n    var rgi_filename = \"\";\n    while(temp_str.includes(\"gbk\")){\n        var temp_str = temp_str.substring(temp_str.indexOf(\"=\") + 1, temp_str.length);\n        var gbk_filename = temp_str.substring(0, temp_str.indexOf(\"&\"));\n        var temp_str = temp_str.substring(temp_str.indexOf(\"=\") + 1, temp_str.length);\n        var rgi_filename = temp_str.substring(0, temp_str.indexOf(\"&\"));\n        temp_str = temp_str.substring(temp_str.indexOf(\"&\") + 1, temp_str.length);\n        data_dict[\"gbkFile_\" + num_files] = gbk_filename;\n        data_dict[\"rgiFile_\" + num_files] = rgi_filename;\n        num_files++;\n    }\n    console.log(data_dict);\n    console.log(\"LALALA\");\n    return data_dict;\n} /*\r\nexport default function handler(req, res) {\r\n  // Get data submitted in request's body.\r\n  const body = req.body\r\n  console.log(\"HERE!\")\r\n\r\n  // Optional logging to see the responses\r\n  // in the command line where next.js app is running.\r\n  //console.log('body: ', body)\r\n  //console.log('req: ', req)\r\n  //console.log('res: ', res)\r\n  //console.log(body.doc)\r\n\r\n  // Guard clause checks for first and last name,\r\n  // and returns early if they are not found\r\n  //if (!body.SessionName) {\r\n    // Sends a HTTP bad request error code\r\n    //return res.status(400).json({ data: 'SessionName or last name not found' })\r\n  //}\r\n\r\n  // Found the name.\r\n  // Sends a HTTP success code\r\n  res.status(200).json({ data: `${body.SessionName}` })\r\n}*/ \n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvc3VibWl0X2Zvcm1pZGFibGUuanMuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBR21DO0FBTUc7QUFDWDtBQVYzQixLQUFLLENBQUNHLE9BQU8sR0FBR0MsbUJBQU8sQ0FBQyx3QkFBUztBQUNqQyxLQUFLLENBQUNDLEdBQUcsR0FBR0YsT0FBTztBQUNuQixLQUFLLENBQUNHLElBQUksR0FBR0YsbUJBQU8sQ0FBQyxrQkFBTTtBQUUzQixHQUFHLENBQUNHLFVBQVUsR0FBR0gsbUJBQU8sQ0FBQyxnQ0FBYTtBQUd0Q0MsR0FBRyxDQUFDRyxHQUFHLENBQUNELFVBQVUsQ0FBQ0UsVUFBVSxDQUFDLENBQUM7SUFBQ0MsUUFBUSxFQUFFLElBQUk7QUFBQyxDQUFDO0FBT2hELEtBQUssQ0FBQ0MsUUFBUSxHQUFHVix3REFBVyxDQUFDLENBQUM7SUFDNUIsRUFBK0I7SUFDL0JXLFNBQVMsRUFBQ0MsR0FBRyxFQUFFQyxHQUFHLEVBQUUsQ0FBQztRQUNuQkEsR0FBRyxDQUFDQyxNQUFNLENBQUMsR0FBRyxFQUFFQyxJQUFJLENBQUMsQ0FBQztZQUFDQyxLQUFLLEdBQUcsUUFBUSxFQUFFSixHQUFHLENBQUNLLE1BQU0sQ0FBQyxhQUFhO1FBQUUsQ0FBQztJQUN0RSxDQUFDO0FBQ0gsQ0FBQztBQUdELEVBQXlCO0FBQ3pCUCxRQUFRLENBQUNRLElBQUksRUFBRU4sR0FBRyxFQUFFQyxHQUFHLEdBQUssQ0FBQztJQUMzQk0sT0FBTyxDQUFDQyxHQUFHLENBQUMsQ0FBUztJQUNyQkQsT0FBTyxDQUFDQyxHQUFHLENBQUNSLEdBQUcsQ0FBQ1MsSUFBSTtJQUNwQixFQW9Db0M7UUFHYkMsSUFBSSxFQUFFLENBQVM7SUFBQyxDQUFDO0FBQzFDLENBQUM7QUFFRCxNQUFNLFNBQVNaLFFBQVE7QUFHdkIsRUFBeUI7QUFDdkIsRUFBUTtBQUNOLEVBQWdFO0FBQ2xFLEVBQUk7QUFDTixFQUFJO1NBRUthO0lBQ1JKLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDSSxPQUFPO0lBQ25CLEdBQUcsQ0FBQ0YsSUFBSSxHQUFHRSxPQUFPLENBQUNDLEtBQUssQ0FBQyxDQUFHO0lBQzVCLEdBQUcsQ0FBQ0MsU0FBUyxHQUFHLENBQUMsQ0FBQztJQUNsQixHQUFHLENBQUNDLFFBQVEsR0FBR0w7SUFDZkksU0FBUzs7SUFDVEMsUUFBUSxHQUFHQSxRQUFRLENBQUNDLFNBQVMsQ0FBQ0Q7SUFDOUIsR0FBRyxDQUFDSSxTQUFTLEdBQUcsQ0FBQztJQUNqQixHQUFHLENBQUNDLFlBQVksR0FBRyxDQUFFO0lBQ3JCLEdBQUcsQ0FBQ0M7Ozs7O1FBS0gsR0FBRyxDQUFDQSxZQUFZLEdBQUdOO1FBQ25CQSxRQUFRLEdBQUdBLFFBQVEsQ0FBQ0M7UUFDcEJGLFNBQVMsQ0FBQyxDQUFVLFlBQUdLO1FBQ3ZCTCxTQUFTLENBQUMsQ0FBVSxZQUFHSyxTQUFTLElBQUlFLFlBQVk7UUFDaERGO0lBQ0QsQ0FBQzs7SUFFRFosT0FBTyxDQUFDQyxHQUFHLENBQUMsQ0FBUTtJQUNwQixNQUFNLENBQUNNLFNBQVM7QUFDakIsQ0FBQyxDQXlCRSIsInNvdXJjZXMiOlsid2VicGFjazovL3dhbGtlcmxhYi8uL3BhZ2VzL2FwaS9zdWJtaXRfZm9ybWlkYWJsZS5qcz9hZjIxIl0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IGV4cHJlc3MgPSByZXF1aXJlKFwiZXhwcmVzc1wiKTtcclxuY29uc3QgYXBwID0gZXhwcmVzcygpO1xyXG5jb25zdCBwYXRoID0gcmVxdWlyZSgncGF0aCcpO1xyXG5pbXBvcnQgZm9ybWlkYWJsZSBmcm9tICdmb3JtaWRhYmxlJztcclxudmFyIGJvZHlQYXJzZXIgPSByZXF1aXJlKCdib2R5LXBhcnNlcicpO1xyXG5cclxuXHJcbmFwcC51c2UoYm9keVBhcnNlci51cmxlbmNvZGVkKHsgZXh0ZW5kZWQ6IHRydWUgfSkpO1xyXG5cclxuaW1wb3J0IG5leHRDb25uZWN0IGZyb20gJ25leHQtY29ubmVjdCc7XHJcbmltcG9ydCBtdWx0ZXIgZnJvbSAnbXVsdGVyJztcclxuXHJcblxyXG5cclxuY29uc3QgYXBpUm91dGUgPSBuZXh0Q29ubmVjdCh7XHJcbiAgLy8gSGFuZGxlIGFueSBvdGhlciBIVFRQIG1ldGhvZFxyXG4gIG9uTm9NYXRjaChyZXEsIHJlcykge1xyXG4gICAgcmVzLnN0YXR1cyg0MDUpLmpzb24oeyBlcnJvcjogYE1ldGhvZCAnJHtyZXEubWV0aG9kfScgTm90IEFsbG93ZWRgIH0pO1xyXG4gIH0sXHJcbn0pO1xyXG5cclxuXHJcbi8vIFByb2Nlc3MgYSBQT1NUIHJlcXVlc3RcclxuYXBpUm91dGUucG9zdCgocmVxLCByZXMpID0+IHtcclxuICBjb25zb2xlLmxvZyhcIlBPU1RJTkdcIilcclxuICBjb25zb2xlLmxvZyhyZXEuYm9keSlcclxuICAvKmNvbnN0IFNlc3Npb25OYW1lID0gcmVxLmJvZHlbXCJTZXNzaW9uTmFtZVwiXVxyXG4gIGNvbnN0IE51bUZpbGVzID0gcmVxLmJvZHlbXCJOdW1GaWxlc1wiXVxyXG4gIGNvbnNvbGUubG9nKFNlc3Npb25OYW1lKVxyXG4gIGNvbnN0IGZvcm0gPSBuZXcgZm9ybWlkYWJsZS5JbmNvbWluZ0Zvcm0oKTtcclxuICBjb25zdCB1cGxvYWRGb2xkZXIgPSBwYXRoLmpvaW4oX19kaXJuYW1lLCBcInB1YmxpY1wiLCBcInVwbG9hZFwiKTsgLy9UT0RPOiBjaGFuZ2UgdGhpcyB0byBiZSBzcGVjaWZpYyBmb3Igc2Vzc2lvblxyXG4gIGZvcm0udXBsb2FkZGlyID0gdXBsb2FkRm9sZGVyO1xyXG4gIGZvcm0udXBsb2FkRGlyID0gdXBsb2FkRm9sZGVyO1xyXG4gIGZvcm0ubXVsdGlwbGVzID0gdHJ1ZTtcclxuICBmb3JtLm1heEZpbGVTaXplID0gNTAgKiAxMDI0ICogMTAyNDsgLy8gNU1CXHJcbiAgY29uc29sZS5sb2coZm9ybSlcclxuICBjb25zb2xlLmxvZyhcInBhcnNpbmcyXCIpXHJcbiAgZm9ybS5wYXJzZShyZXEsIGFzeW5jIChlcnIsIGZpZWxkcywgZmlsZXMpID0+IHtcclxuICBjb25zb2xlLmxvZyhcImluc2lkZV9wYXJzZVwiKVxyXG4gIGNvbnNvbGUubG9nKGZpZWxkcyk7XHJcbiAgY29uc29sZS5sb2coZmlsZXMpO1xyXG4gIGlmIChlcnIpIHtcclxuICAgIGNvbnNvbGUubG9nKFwiRXJyb3IgcGFyc2luZyB0aGUgZmlsZXNcIik7XHJcbiAgICByZXR1cm4gcmVzLnN0YXR1cyg0MDApLmpzb24oe1xyXG4gICAgICBzdGF0dXM6IFwiRmFpbFwiLFxyXG4gICAgICBtZXNzYWdlOiBcIlRoZXJlIHdhcyBhbiBlcnJvciBwYXJzaW5nIHRoZSBmaWxlc1wiLFxyXG4gICAgICBlcnJvcjogZXJyLFxyXG4gICAgfSk7XHJcbiAgfVxyXG59KTtcclxuICBcclxuICAvL2NvbnN0IHVwbG9hZCA9IG11bHRlcih7XHJcbiAgLy9zdG9yYWdlOiBtdWx0ZXIuZGlza1N0b3JhZ2Uoe1xyXG4gICAgLy9kZXN0aW5hdGlvbjogJy4vcHVibGljL3VwbG9hZHMnLFxyXG4gICAgLy9maWxlbmFtZTogKHJlcSwgZmlsZSwgY2IpID0+IGNiKG51bGwsIGZpbGUub3JpZ2luYWxuYW1lKSxcclxuICAvL30pLFxyXG4gIC8vfSk7XHJcblxyXG4gIC8vIFJldHVybnMgbWlkZGxld2FyZSB0aGF0IHByb2Nlc3NlcyBtdWx0aXBsZSBmaWxlcyBzaGFyaW5nIHRoZSBzYW1lIGZpZWxkIG5hbWUuXHJcbiAgLy9jb25zdCB1cGxvYWRNaWRkbGV3YXJlMSA9IHVwbG9hZC5hcnJheSgnZ2JrRmlsZV8xJyk7XHJcbiAgXHJcbiAgLy8gQWRkcyB0aGUgbWlkZGxld2FyZSB0byBOZXh0LUNvbm5lY3RcclxuICAvL2FwaVJvdXRlLnVzZSh1cGxvYWRNaWRkbGV3YXJlMSk7Ki9cclxuICBcclxuXHJcbiAgcmVzLnN0YXR1cygyMDApLmpzb24oeyBkYXRhOiAnc3VjY2VzcycgfSk7XHJcbn0pO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgYXBpUm91dGU7XHJcblxyXG5cclxuLy9leHBvcnQgY29uc3QgY29uZmlnID0ge1xyXG4gIC8vYXBpOiB7XHJcbiAgICAvL2JvZHlQYXJzZXI6IGZhbHNlLCAvLyBEaXNhbGxvdyBib2R5IHBhcnNpbmcsIGNvbnN1bWUgYXMgc3RyZWFtXHJcbiAgLy99LFxyXG4vL307XHJcblxyXG5mdW5jdGlvbiBwcm9jZXNzSW5jb21pbmdVUkxEYXRhKFVSTERhdGEpIHtcclxuXHRjb25zb2xlLmxvZyhVUkxEYXRhKVxyXG5cdGxldCBkYXRhID0gVVJMRGF0YS5zcGxpdChcIj9cIilbMV1cclxuXHR2YXIgZGF0YV9kaWN0ID0ge31cclxuXHR2YXIgdGVtcF9zdHIgPSBkYXRhLnN1YnN0cmluZyhkYXRhLmluZGV4T2YoXCJTZXNzaW9uTmFtZT1cIikgKyAxMixkYXRhLmxlbmd0aClcclxuXHRkYXRhX2RpY3RbXCJTZXNzaW9uTmFtZVwiXSA9IHRlbXBfc3RyLnN1YnN0cmluZygwLHRlbXBfc3RyLmluZGV4T2YoXCImXCIpKS8vZGF0YS5zcGxpdChcIlNlc3Npb25OYW1lXCIpWzFdLnNwbGl0KFwiPVwiKVsxXS5zcGxpdChcIiZcIilbMF1cclxuXHR0ZW1wX3N0ciA9IHRlbXBfc3RyLnN1YnN0cmluZyh0ZW1wX3N0ci5pbmRleE9mKFwiJlwiKSsxLHRlbXBfc3RyLmxlbmd0aClcclxuXHR2YXIgbnVtX2ZpbGVzID0gMFxyXG5cdHZhciBnYmtfZmlsZW5hbWUgPSBcIlwiXHJcblx0dmFyIHJnaV9maWxlbmFtZSA9IFwiXCJcclxuXHR3aGlsZSh0ZW1wX3N0ci5pbmNsdWRlcyhcImdia1wiKSl7XHJcblx0XHR2YXIgdGVtcF9zdHIgPSB0ZW1wX3N0ci5zdWJzdHJpbmcodGVtcF9zdHIuaW5kZXhPZihcIj1cIikgKyAxLHRlbXBfc3RyLmxlbmd0aClcclxuXHRcdHZhciBnYmtfZmlsZW5hbWUgPSB0ZW1wX3N0ci5zdWJzdHJpbmcoMCx0ZW1wX3N0ci5pbmRleE9mKFwiJlwiKSlcclxuXHRcdHZhciB0ZW1wX3N0ciA9IHRlbXBfc3RyLnN1YnN0cmluZyh0ZW1wX3N0ci5pbmRleE9mKFwiPVwiKSArIDEsdGVtcF9zdHIubGVuZ3RoKVxyXG5cdFx0dmFyIHJnaV9maWxlbmFtZSA9IHRlbXBfc3RyLnN1YnN0cmluZygwLHRlbXBfc3RyLmluZGV4T2YoXCImXCIpKVxyXG5cdFx0dGVtcF9zdHIgPSB0ZW1wX3N0ci5zdWJzdHJpbmcodGVtcF9zdHIuaW5kZXhPZihcIiZcIikrMSx0ZW1wX3N0ci5sZW5ndGgpXHJcblx0XHRkYXRhX2RpY3RbXCJnYmtGaWxlX1wiICsgbnVtX2ZpbGVzXSA9IGdia19maWxlbmFtZVxyXG5cdFx0ZGF0YV9kaWN0W1wicmdpRmlsZV9cIiArIG51bV9maWxlc10gPSByZ2lfZmlsZW5hbWVcclxuXHRcdG51bV9maWxlcysrXHJcblx0fVxyXG5cdGNvbnNvbGUubG9nKGRhdGFfZGljdClcclxuXHRjb25zb2xlLmxvZyhcIkxBTEFMQVwiKVxyXG5cdHJldHVybihkYXRhX2RpY3QpXHJcbn1cclxuXHJcbi8qXHJcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGhhbmRsZXIocmVxLCByZXMpIHtcclxuICAvLyBHZXQgZGF0YSBzdWJtaXR0ZWQgaW4gcmVxdWVzdCdzIGJvZHkuXHJcbiAgY29uc3QgYm9keSA9IHJlcS5ib2R5XHJcbiAgY29uc29sZS5sb2coXCJIRVJFIVwiKVxyXG5cclxuICAvLyBPcHRpb25hbCBsb2dnaW5nIHRvIHNlZSB0aGUgcmVzcG9uc2VzXHJcbiAgLy8gaW4gdGhlIGNvbW1hbmQgbGluZSB3aGVyZSBuZXh0LmpzIGFwcCBpcyBydW5uaW5nLlxyXG4gIC8vY29uc29sZS5sb2coJ2JvZHk6ICcsIGJvZHkpXHJcbiAgLy9jb25zb2xlLmxvZygncmVxOiAnLCByZXEpXHJcbiAgLy9jb25zb2xlLmxvZygncmVzOiAnLCByZXMpXHJcbiAgLy9jb25zb2xlLmxvZyhib2R5LmRvYylcclxuXHJcbiAgLy8gR3VhcmQgY2xhdXNlIGNoZWNrcyBmb3IgZmlyc3QgYW5kIGxhc3QgbmFtZSxcclxuICAvLyBhbmQgcmV0dXJucyBlYXJseSBpZiB0aGV5IGFyZSBub3QgZm91bmRcclxuICAvL2lmICghYm9keS5TZXNzaW9uTmFtZSkge1xyXG4gICAgLy8gU2VuZHMgYSBIVFRQIGJhZCByZXF1ZXN0IGVycm9yIGNvZGVcclxuICAgIC8vcmV0dXJuIHJlcy5zdGF0dXMoNDAwKS5qc29uKHsgZGF0YTogJ1Nlc3Npb25OYW1lIG9yIGxhc3QgbmFtZSBub3QgZm91bmQnIH0pXHJcbiAgLy99XHJcblxyXG4gIC8vIEZvdW5kIHRoZSBuYW1lLlxyXG4gIC8vIFNlbmRzIGEgSFRUUCBzdWNjZXNzIGNvZGVcclxuICByZXMuc3RhdHVzKDIwMCkuanNvbih7IGRhdGE6IGAke2JvZHkuU2Vzc2lvbk5hbWV9YCB9KVxyXG59Ki9cclxuIl0sIm5hbWVzIjpbImZvcm1pZGFibGUiLCJuZXh0Q29ubmVjdCIsIm11bHRlciIsImV4cHJlc3MiLCJyZXF1aXJlIiwiYXBwIiwicGF0aCIsImJvZHlQYXJzZXIiLCJ1c2UiLCJ1cmxlbmNvZGVkIiwiZXh0ZW5kZWQiLCJhcGlSb3V0ZSIsIm9uTm9NYXRjaCIsInJlcSIsInJlcyIsInN0YXR1cyIsImpzb24iLCJlcnJvciIsIm1ldGhvZCIsInBvc3QiLCJjb25zb2xlIiwibG9nIiwiYm9keSIsImRhdGEiLCJwcm9jZXNzSW5jb21pbmdVUkxEYXRhIiwiVVJMRGF0YSIsInNwbGl0IiwiZGF0YV9kaWN0IiwidGVtcF9zdHIiLCJzdWJzdHJpbmciLCJpbmRleE9mIiwibGVuZ3RoIiwibnVtX2ZpbGVzIiwiZ2JrX2ZpbGVuYW1lIiwicmdpX2ZpbGVuYW1lIiwiaW5jbHVkZXMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(api)/./pages/api/submit_formidable.js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/submit_formidable.js"));
module.exports = __webpack_exports__;

})();