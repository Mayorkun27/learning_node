// // let http = require('http');
// // let path = require('path');
// // let fs = require('fs');
// import http from 'http';
// import path from 'path';
// import fs from 'fs';

// const server = http.createServer( (req, res, next) => {
//     if (req.url == "/") {
//         fs.readFile(path.join(process.cwd(), "Kenny", "index.html"), "utf-8", (err, data) => {
//             if (err) {
//                 res.writeHead(404, {"Content-Type": "text/plain"});
//                 res.end(err);
//             } else {
//                 res.writeHead(200, {"Content-Type": "text/html"});
//                 res.end(data);
//             }
//         })
//     }
//     else if (req.url == "/style.css") {
//         fs.readFile(path.join(process.cwd(), "Kenny", "style.css"), "utf-8", (err, data) => {
//             if (err) {
//                 res.writeHead(404, {"Content-Type": "text/plain"});
//                 res.end("here is the err" + err);
//             } else {
//                 res.writeHead(200, {"Content-Type": "text/css"});
//                 res.end(data);
//             }
//         })
//     }
// });
// server.listen(8080, () => {
//     console.log("server running on port 8080");
// });

//Server
import path from 'path';
import express from 'express';
const app = express();

//Password encryption
import bcrypt from 'bcrypt';

//Connecting to database (MongoDB)
import dotenv from 'dotenv';

import connectdB from './dB/connect.js';

import colors from 'colors';
import morgan from 'morgan';

import userModels from './models/usermodels.js';

import authroute from './routes/authroute.js';

dotenv.config();
connectdB();

//To load my server
// app.use('/about', express.static(path.join(process.cwd(), '/Kenny')));
// app.use('/package', express.static(path.join(process.cwd(), 'package.json')));
// app.get('/package', function (req, res) {
//     res.sendFile(path.join(process.cwd(),"demoapi.json"));
// });


// app.get('/', function (req, res) {
//     res.sendFile(path.join(process.cwd(), "OKX", "okx.html"));
// });
// app.get('/okx.css', function (req, res) {
//     res.sendFile(path.join(process.cwd(), "OKX", "okx.css"));
// });
// app.get('/about', function (req, res) {
//     res.send('My About Page')
// });
// app.get('/contact', function (req, res) {
//     res.send('My Contact Page')
// });
// app.get('/service', function (req, res) {
//     res.send('My Service Page')
// });


app.use('/', express.static(path.join(process.cwd(), '/FreeWeb')));
//For getting user info from the sign up page
app.use(express.json());
app.use(morgan("dev"))
app.use(express.urlencoded({ extended: false }));
app.post('/signup');
 

//Using postman to send data to the database 
app.use('/api/v1/auth', authroute);

const PORT = process.env.PORT || 8000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`.bgMagenta);
});