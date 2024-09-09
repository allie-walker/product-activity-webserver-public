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
exports.id = "pages/api/submit";
exports.ids = ["pages/api/submit"];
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

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

module.exports = require("fs");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ "(api)/./pages/api/submit.js":
/*!*****************************!*\
  !*** ./pages/api/submit.js ***!
  \*****************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"config\": () => (/* binding */ config),\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var formidable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! formidable */ \"formidable\");\n/* harmony import */ var formidable__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(formidable__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_connect__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next-connect */ \"next-connect\");\n/* harmony import */ var multer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! multer */ \"multer\");\n/* harmony import */ var multer__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(multer__WEBPACK_IMPORTED_MODULE_2__);\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([next_connect__WEBPACK_IMPORTED_MODULE_1__]);\nnext_connect__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\nconst express = __webpack_require__(/*! express */ \"express\");\nconst app = express();\nconst path = __webpack_require__(/*! path */ \"path\");\nvar bodyParser = __webpack_require__(/*! body-parser */ \"body-parser\");\nvar fs = __webpack_require__(/*! fs */ \"fs\");\nconst config = {\n    api: {\n        bodyParser: false\n    }\n};\napp.use(bodyParser.urlencoded({\n    extended: true\n}));\n// Process a POST request\nfunction handler(req, res) {\n    console.log(\"POSTING\");\n    console.log(req.body);\n    const form = new (formidable__WEBPACK_IMPORTED_MODULE_0___default().IncomingForm)();\n    const uploadFolder = path.join(\"public\", \"uploads\"); //TODO: change this to be specific for session\n    form.uploaddir = uploadFolder;\n    form.uploadDir = uploadFolder;\n    form.multiples = true;\n    form.maxFileSize = 50 * 1024 * 1024; // 5MB\n    //form.on('fileBegin', function(name, file) {\n    //console.log(\"filebegin\")\n    //rename the incoming file to the file's name\n    //file.path = (file.path, form.uploadDir + \"/\" + file.name);\n    //});\n    //form.on('file', function(field, file) {\n    //console.log(\"onfile\")\n    //console.log(file.path)\n    //console.log(file)\n    //console.log(file.originalFilename)\n    //rename the incoming file to the file's name\n    //fs.rename(file.path, form.uploadDir + \"/\" + file.originalFilename,() =>{console.log(\"File Renamed\")});\n    //});\n    console.log(form);\n    console.log(\"parsing2\");\n    form.parse(req, async (err, fields, files)=>{\n        console.log(\"inside_parse\");\n        console.log(fields);\n        //console.log(files);\n        //console.log(files['gbkFile_0']);\n        let num_gbks = 0;\n        let gbk_rgi_match = {} //replace this with database eventually!\n        ;\n        for(let f_label in files){\n            console.log(f_label);\n            //console.log(files[f_label].filepath)\n            console.log(files[f_label].originalFilename);\n            //console.log(form.uploadDir + \"/\" + files[f_label].originalFilename)\n            //TODO: fix this to add files to database\n            if (files[f_label].originalFilename.length > 0) {\n                fs.rename(files[f_label].filepath, form.uploadDir + \"/\" + fields[\"SessionName\"] + \"_\" + files[f_label].originalFilename, ()=>{\n                    console.log(\"File Renamed\");\n                });\n            } else {\n                fs.unlink(files[f_label].filepath, ()=>{\n                    console.log(\"File Renamed\");\n                });\n            }\n            if (f_label.includes(\"gbk\")) {\n                num_gbks++;\n                let index = f_label.substring(f_label.indexOf(\"_\") + 1, f_label.length);\n                let rgi_file = files[\"rgiFile_\" + index];\n                console.log(\"rgiFile_\" + index);\n                console.log(rgi_file);\n                if (rgi_file.originalFilename.length > 0) {\n                    //run ML with both files\n                    console.log(\"both gbk and rgi file\");\n                } else {\n                    //run ML with just genbank file\n                    console.log(\"gbk file only\");\n                }\n            }\n        }\n        ;\n        if (err) {\n            console.log(\"Error parsing the files\");\n            return res.status(400).json({\n                status: \"Fail\",\n                message: \"There was an error parsing the files\",\n                error: err\n            });\n        }\n    });\n    console.log(\"doneparsing\");\n    //const SessionName = req.body[\"SessionName\"]\n    //console.log(SessionName)\n    //console.log(req.body)\n    /*const SessionName = req.body[\"SessionName\"]\r\n  const NumFiles = req.body[\"NumFiles\"]\r\n  console.log(SessionName)\r\n  \r\n  \r\n  \r\n  \r\n\r\n  \r\n  //const upload = multer({\r\n  //storage: multer.diskStorage({\r\n    //destination: './public/uploads',\r\n    //filename: (req, file, cb) => cb(null, file.originalname),\r\n  //}),\r\n  //});\r\n\r\n  // Returns middleware that processes multiple files sharing the same field name.\r\n  //const uploadMiddleware1 = upload.array('gbkFile_1');\r\n  \r\n  // Adds the middleware to Next-Connect\r\n  //apiRoute.use(uploadMiddleware1);*/ res.status(200).json({\n        data: 'success'\n    });\n    return;\n};\n; //export const config = {\n //api: {\n //bodyParser: false, // Disallow body parsing, consume as stream\n //},\n //};\n /*\r\nexport default function handler(req, res) {\r\n  // Get data submitted in request's body.\r\n  const body = req.body\r\n  console.log(\"HERE!\")\r\n\r\n  // Optional logging to see the responses\r\n  // in the command line where next.js app is running.\r\n  //console.log('body: ', body)\r\n  //console.log('req: ', req)\r\n  //console.log('res: ', res)\r\n  //console.log(body.doc)\r\n\r\n  // Guard clause checks for first and last name,\r\n  // and returns early if they are not found\r\n  //if (!body.SessionName) {\r\n    // Sends a HTTP bad request error code\r\n    //return res.status(400).json({ data: 'SessionName or last name not found' })\r\n  //}\r\n\r\n  // Found the name.\r\n  // Sends a HTTP success code\r\n  res.status(200).json({ data: `${body.SessionName}` })\r\n}*/ \n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Q0FBc0M7Z0JBQy9DQyxLQUFLLEVBQUVuQixHQUFHO1lBQ1osQ0FBQztRQUNILENBQUM7SUFDRCxDQUFDO0lBQ0RaLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLENBQWE7SUFDekIsRUFBNkM7SUFDN0MsRUFBMEI7SUFDMUIsRUFBdUI7SUFDdkIsRUFvQm9DO1FBR2IrQixJQUFJLEVBQUUsQ0FBUztJQUFDLENBQUM7O0FBRTFDLENBQUM7Q0FJRCxDQUF5QjtBQUN2QixDQUFRO0FBQ04sQ0FBZ0U7QUFDbEUsQ0FBSTtBQUNOLENBQUk7QUFJSixDQXVCRyIsInNvdXJjZXMiOlsid2VicGFjazovL3dhbGtlcmxhYi8uL3BhZ2VzL2FwaS9zdWJtaXQuanM/MjU4MCJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBleHByZXNzID0gcmVxdWlyZShcImV4cHJlc3NcIik7XHJcbmNvbnN0IGFwcCA9IGV4cHJlc3MoKTtcclxuY29uc3QgcGF0aCA9IHJlcXVpcmUoJ3BhdGgnKTtcclxuaW1wb3J0IGZvcm1pZGFibGUgZnJvbSAnZm9ybWlkYWJsZSc7XHJcbnZhciBib2R5UGFyc2VyID0gcmVxdWlyZSgnYm9keS1wYXJzZXInKTtcclxudmFyIGZzID0gcmVxdWlyZSgnZnMnKTtcclxuXHJcbmV4cG9ydCBjb25zdCBjb25maWcgPSB7XHJcbiAgYXBpOiB7XHJcbiAgICBib2R5UGFyc2VyOiBmYWxzZSxcclxuICB9LFxyXG59O1xyXG5cclxuYXBwLnVzZShib2R5UGFyc2VyLnVybGVuY29kZWQoeyBleHRlbmRlZDogdHJ1ZSB9KSk7XHJcblxyXG5pbXBvcnQgbmV4dENvbm5lY3QgZnJvbSAnbmV4dC1jb25uZWN0JztcclxuaW1wb3J0IG11bHRlciBmcm9tICdtdWx0ZXInO1xyXG5cclxuXHJcblxyXG5cclxuXHJcbi8vIFByb2Nlc3MgYSBQT1NUIHJlcXVlc3RcclxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gaGFuZGxlcihyZXEsIHJlcyl7XHJcbiAgY29uc29sZS5sb2coXCJQT1NUSU5HXCIpXHJcbiAgY29uc29sZS5sb2cocmVxLmJvZHkpXHJcbiAgY29uc3QgZm9ybSA9IG5ldyBmb3JtaWRhYmxlLkluY29taW5nRm9ybSgpO1xyXG4gIGNvbnN0IHVwbG9hZEZvbGRlciA9IHBhdGguam9pbihcInB1YmxpY1wiLCBcInVwbG9hZHNcIik7IC8vVE9ETzogY2hhbmdlIHRoaXMgdG8gYmUgc3BlY2lmaWMgZm9yIHNlc3Npb25cclxuICBmb3JtLnVwbG9hZGRpciA9IHVwbG9hZEZvbGRlcjtcclxuICBmb3JtLnVwbG9hZERpciA9IHVwbG9hZEZvbGRlcjtcclxuICBmb3JtLm11bHRpcGxlcyA9IHRydWU7XHJcbiAgZm9ybS5tYXhGaWxlU2l6ZSA9IDUwICogMTAyNCAqIDEwMjQ7IC8vIDVNQlxyXG4gIC8vZm9ybS5vbignZmlsZUJlZ2luJywgZnVuY3Rpb24obmFtZSwgZmlsZSkge1xyXG5cdCAgLy9jb25zb2xlLmxvZyhcImZpbGViZWdpblwiKVxyXG4gICAgICAgICAgICAvL3JlbmFtZSB0aGUgaW5jb21pbmcgZmlsZSB0byB0aGUgZmlsZSdzIG5hbWVcclxuICAgICAgICAgICAgICAgIC8vZmlsZS5wYXRoID0gKGZpbGUucGF0aCwgZm9ybS51cGxvYWREaXIgKyBcIi9cIiArIGZpbGUubmFtZSk7XHJcbiAgICAgICAgLy99KTtcclxuXHQvL2Zvcm0ub24oJ2ZpbGUnLCBmdW5jdGlvbihmaWVsZCwgZmlsZSkge1xyXG5cdFx0Ly9jb25zb2xlLmxvZyhcIm9uZmlsZVwiKVxyXG5cdFx0Ly9jb25zb2xlLmxvZyhmaWxlLnBhdGgpXHJcblx0XHQvL2NvbnNvbGUubG9nKGZpbGUpXHJcblx0XHQvL2NvbnNvbGUubG9nKGZpbGUub3JpZ2luYWxGaWxlbmFtZSlcclxuICAgICAgICAgICAgLy9yZW5hbWUgdGhlIGluY29taW5nIGZpbGUgdG8gdGhlIGZpbGUncyBuYW1lXHJcbiAgICAgICAgICAgICAgICAvL2ZzLnJlbmFtZShmaWxlLnBhdGgsIGZvcm0udXBsb2FkRGlyICsgXCIvXCIgKyBmaWxlLm9yaWdpbmFsRmlsZW5hbWUsKCkgPT57Y29uc29sZS5sb2coXCJGaWxlIFJlbmFtZWRcIil9KTtcclxuICAgICAgICAvL30pO1xyXG5cclxuXHRcdFxyXG4gIGNvbnNvbGUubG9nKGZvcm0pXHJcbiAgY29uc29sZS5sb2coXCJwYXJzaW5nMlwiKVxyXG4gIGZvcm0ucGFyc2UocmVxLCBhc3luYyAoZXJyLCBmaWVsZHMsIGZpbGVzKSA9PiB7XHJcbiAgY29uc29sZS5sb2coXCJpbnNpZGVfcGFyc2VcIilcclxuICBjb25zb2xlLmxvZyhmaWVsZHMpO1xyXG4gIC8vY29uc29sZS5sb2coZmlsZXMpO1xyXG4gIC8vY29uc29sZS5sb2coZmlsZXNbJ2dia0ZpbGVfMCddKTtcclxuICBsZXQgbnVtX2dia3MgPSAwO1xyXG4gIGxldCBnYmtfcmdpX21hdGNoID0ge30gLy9yZXBsYWNlIHRoaXMgd2l0aCBkYXRhYmFzZSBldmVudHVhbGx5IVxyXG4gIGZvcihsZXQgZl9sYWJlbCBpbiBmaWxlcyl7XHJcblx0ICBjb25zb2xlLmxvZyhmX2xhYmVsKVxyXG5cdCAgLy9jb25zb2xlLmxvZyhmaWxlc1tmX2xhYmVsXS5maWxlcGF0aClcclxuXHQgIGNvbnNvbGUubG9nKGZpbGVzW2ZfbGFiZWxdLm9yaWdpbmFsRmlsZW5hbWUpXHJcblx0ICAvL2NvbnNvbGUubG9nKGZvcm0udXBsb2FkRGlyICsgXCIvXCIgKyBmaWxlc1tmX2xhYmVsXS5vcmlnaW5hbEZpbGVuYW1lKVxyXG5cdCAgLy9UT0RPOiBmaXggdGhpcyB0byBhZGQgZmlsZXMgdG8gZGF0YWJhc2VcclxuXHQgIGlmKGZpbGVzW2ZfbGFiZWxdLm9yaWdpbmFsRmlsZW5hbWUubGVuZ3RoID4gMCl7XHJcblx0ICBmcy5yZW5hbWUoZmlsZXNbZl9sYWJlbF0uZmlsZXBhdGgsIGZvcm0udXBsb2FkRGlyICsgXCIvXCIgKyBmaWVsZHNbXCJTZXNzaW9uTmFtZVwiXSArIFwiX1wiICtmaWxlc1tmX2xhYmVsXS5vcmlnaW5hbEZpbGVuYW1lLCgpID0+e2NvbnNvbGUubG9nKFwiRmlsZSBSZW5hbWVkXCIpfSk7XHJcblx0ICB9ZWxzZXtcclxuXHRcdCAgZnMudW5saW5rKGZpbGVzW2ZfbGFiZWxdLmZpbGVwYXRoLCAoKT0+e2NvbnNvbGUubG9nKFwiRmlsZSBSZW5hbWVkXCIpfSlcclxuXHQgIH1cclxuXHQgIFxyXG5cdCAgaWYoZl9sYWJlbC5pbmNsdWRlcyhcImdia1wiKSl7XHJcblx0XHQgIG51bV9nYmtzKys7XHJcblx0XHQgIGxldCBpbmRleCA9IGZfbGFiZWwuc3Vic3RyaW5nKGZfbGFiZWwuaW5kZXhPZihcIl9cIikrMSxmX2xhYmVsLmxlbmd0aCk7XHJcblx0XHQgIGxldCByZ2lfZmlsZSA9IGZpbGVzW1wicmdpRmlsZV9cIitpbmRleF07XHJcblx0XHQgIGNvbnNvbGUubG9nKFwicmdpRmlsZV9cIitpbmRleClcclxuXHRcdCAgY29uc29sZS5sb2cocmdpX2ZpbGUpXHJcblx0XHQgIGlmKHJnaV9maWxlLm9yaWdpbmFsRmlsZW5hbWUubGVuZ3RoID4gMCl7XHJcblx0XHRcdCAgLy9ydW4gTUwgd2l0aCBib3RoIGZpbGVzXHJcblx0XHRcdCAgY29uc29sZS5sb2coXCJib3RoIGdiayBhbmQgcmdpIGZpbGVcIilcclxuXHRcdCAgfVxyXG5cdFx0ICBlbHNle1xyXG5cdFx0XHQgIC8vcnVuIE1MIHdpdGgganVzdCBnZW5iYW5rIGZpbGVcclxuXHRcdFx0ICBjb25zb2xlLmxvZyhcImdiayBmaWxlIG9ubHlcIilcclxuXHRcdCAgfVxyXG5cdCAgfVxyXG5cdCAgXHJcbiAgfTtcclxuICBcclxuICBpZiAoZXJyKSB7XHJcbiAgICBjb25zb2xlLmxvZyhcIkVycm9yIHBhcnNpbmcgdGhlIGZpbGVzXCIpO1xyXG4gICAgIHJldHVybiByZXMuc3RhdHVzKDQwMCkuanNvbih7XHJcbiAgICAgIHN0YXR1czogXCJGYWlsXCIsXHJcbiAgICAgIG1lc3NhZ2U6IFwiVGhlcmUgd2FzIGFuIGVycm9yIHBhcnNpbmcgdGhlIGZpbGVzXCIsXHJcbiAgICAgIGVycm9yOiBlcnIsXHJcbiAgICB9KTtcclxuICB9XHJcbiAgfSk7XHJcbiAgY29uc29sZS5sb2coXCJkb25lcGFyc2luZ1wiKVxyXG4gIC8vY29uc3QgU2Vzc2lvbk5hbWUgPSByZXEuYm9keVtcIlNlc3Npb25OYW1lXCJdXHJcbiAgLy9jb25zb2xlLmxvZyhTZXNzaW9uTmFtZSlcclxuICAvL2NvbnNvbGUubG9nKHJlcS5ib2R5KVxyXG4gIC8qY29uc3QgU2Vzc2lvbk5hbWUgPSByZXEuYm9keVtcIlNlc3Npb25OYW1lXCJdXHJcbiAgY29uc3QgTnVtRmlsZXMgPSByZXEuYm9keVtcIk51bUZpbGVzXCJdXHJcbiAgY29uc29sZS5sb2coU2Vzc2lvbk5hbWUpXHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgXHJcblxyXG4gIFxyXG4gIC8vY29uc3QgdXBsb2FkID0gbXVsdGVyKHtcclxuICAvL3N0b3JhZ2U6IG11bHRlci5kaXNrU3RvcmFnZSh7XHJcbiAgICAvL2Rlc3RpbmF0aW9uOiAnLi9wdWJsaWMvdXBsb2FkcycsXHJcbiAgICAvL2ZpbGVuYW1lOiAocmVxLCBmaWxlLCBjYikgPT4gY2IobnVsbCwgZmlsZS5vcmlnaW5hbG5hbWUpLFxyXG4gIC8vfSksXHJcbiAgLy99KTtcclxuXHJcbiAgLy8gUmV0dXJucyBtaWRkbGV3YXJlIHRoYXQgcHJvY2Vzc2VzIG11bHRpcGxlIGZpbGVzIHNoYXJpbmcgdGhlIHNhbWUgZmllbGQgbmFtZS5cclxuICAvL2NvbnN0IHVwbG9hZE1pZGRsZXdhcmUxID0gdXBsb2FkLmFycmF5KCdnYmtGaWxlXzEnKTtcclxuICBcclxuICAvLyBBZGRzIHRoZSBtaWRkbGV3YXJlIHRvIE5leHQtQ29ubmVjdFxyXG4gIC8vYXBpUm91dGUudXNlKHVwbG9hZE1pZGRsZXdhcmUxKTsqL1xyXG4gIFxyXG5cclxuICByZXMuc3RhdHVzKDIwMCkuanNvbih7IGRhdGE6ICdzdWNjZXNzJyB9KTtcclxuICByZXR1cm47XHJcbn07XHJcblxyXG5cclxuXHJcbi8vZXhwb3J0IGNvbnN0IGNvbmZpZyA9IHtcclxuICAvL2FwaToge1xyXG4gICAgLy9ib2R5UGFyc2VyOiBmYWxzZSwgLy8gRGlzYWxsb3cgYm9keSBwYXJzaW5nLCBjb25zdW1lIGFzIHN0cmVhbVxyXG4gIC8vfSxcclxuLy99O1xyXG5cclxuXHJcblxyXG4vKlxyXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBoYW5kbGVyKHJlcSwgcmVzKSB7XHJcbiAgLy8gR2V0IGRhdGEgc3VibWl0dGVkIGluIHJlcXVlc3QncyBib2R5LlxyXG4gIGNvbnN0IGJvZHkgPSByZXEuYm9keVxyXG4gIGNvbnNvbGUubG9nKFwiSEVSRSFcIilcclxuXHJcbiAgLy8gT3B0aW9uYWwgbG9nZ2luZyB0byBzZWUgdGhlIHJlc3BvbnNlc1xyXG4gIC8vIGluIHRoZSBjb21tYW5kIGxpbmUgd2hlcmUgbmV4dC5qcyBhcHAgaXMgcnVubmluZy5cclxuICAvL2NvbnNvbGUubG9nKCdib2R5OiAnLCBib2R5KVxyXG4gIC8vY29uc29sZS5sb2coJ3JlcTogJywgcmVxKVxyXG4gIC8vY29uc29sZS5sb2coJ3JlczogJywgcmVzKVxyXG4gIC8vY29uc29sZS5sb2coYm9keS5kb2MpXHJcblxyXG4gIC8vIEd1YXJkIGNsYXVzZSBjaGVja3MgZm9yIGZpcnN0IGFuZCBsYXN0IG5hbWUsXHJcbiAgLy8gYW5kIHJldHVybnMgZWFybHkgaWYgdGhleSBhcmUgbm90IGZvdW5kXHJcbiAgLy9pZiAoIWJvZHkuU2Vzc2lvbk5hbWUpIHtcclxuICAgIC8vIFNlbmRzIGEgSFRUUCBiYWQgcmVxdWVzdCBlcnJvciBjb2RlXHJcbiAgICAvL3JldHVybiByZXMuc3RhdHVzKDQwMCkuanNvbih7IGRhdGE6ICdTZXNzaW9uTmFtZSBvciBsYXN0IG5hbWUgbm90IGZvdW5kJyB9KVxyXG4gIC8vfVxyXG5cclxuICAvLyBGb3VuZCB0aGUgbmFtZS5cclxuICAvLyBTZW5kcyBhIEhUVFAgc3VjY2VzcyBjb2RlXHJcbiAgcmVzLnN0YXR1cygyMDApLmpzb24oeyBkYXRhOiBgJHtib2R5LlNlc3Npb25OYW1lfWAgfSlcclxufSovXHJcbiJdLCJuYW1lcyI6WyJmb3JtaWRhYmxlIiwibmV4dENvbm5lY3QiLCJtdWx0ZXIiLCJleHByZXNzIiwicmVxdWlyZSIsImFwcCIsInBhdGgiLCJib2R5UGFyc2VyIiwiZnMiLCJjb25maWciLCJhcGkiLCJ1c2UiLCJ1cmxlbmNvZGVkIiwiZXh0ZW5kZWQiLCJoYW5kbGVyIiwicmVxIiwicmVzIiwiY29uc29sZSIsImxvZyIsImJvZHkiLCJmb3JtIiwiSW5jb21pbmdGb3JtIiwidXBsb2FkRm9sZGVyIiwiam9pbiIsInVwbG9hZGRpciIsInVwbG9hZERpciIsIm11bHRpcGxlcyIsIm1heEZpbGVTaXplIiwicGFyc2UiLCJlcnIiLCJmaWVsZHMiLCJmaWxlcyIsIm51bV9nYmtzIiwiZ2JrX3JnaV9tYXRjaCIsImZfbGFiZWwiLCJvcmlnaW5hbEZpbGVuYW1lIiwibGVuZ3RoIiwicmVuYW1lIiwiZmlsZXBhdGgiLCJ1bmxpbmsiLCJpbmNsdWRlcyIsImluZGV4Iiwic3Vic3RyaW5nIiwiaW5kZXhPZiIsInJnaV9maWxlIiwic3RhdHVzIiwianNvbiIsIm1lc3NhZ2UiLCJlcnJvciIsImRhdGEiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(api)/./pages/api/submit.js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/submit.js"));
module.exports = __webpack_exports__;

})();