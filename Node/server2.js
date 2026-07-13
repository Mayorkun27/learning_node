const readline = require("readline")
const fs = require("fs")
const http = require("http")

// server is capable of handling request and also processing them
// createServer() creates a server, req is request, res is response


//Step 1: Creating the server
const server = http.createServer((req, res) => {
    res.end("Hello from this server")//res acts when server loads
    console.log("A new request is received");
    // console.log(res);
})

//Step 2: Starting the server
//listen() starts the new server and listens for new request
server.listen(8000, 'localhost', () => { //localhost is used or 127.0.0.1:(port number)
    console.log("Server has started"); //This runs when a new request is received i.e when the address is sought
})