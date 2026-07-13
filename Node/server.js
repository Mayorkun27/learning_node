const http = require('http')
const path = require("path")
const fs = require("fs")

// const server = http.createServer((req, res)=>{
//     if(req.url == "/"){
//         res.write("welcome")
//         res.end("word")
//     }
// })

// server.listen(3000, ()=>{
//     console.log("server running on port 3000");
// })


// const server = http.createServer( (req, res) => {
//    if (req.url == "/") {
//     res.writeHead(200, {"Content-Type" : "text/plain"})
//     res.end("Hello there, This is home page")
//    } else if (req.url === "/about") {
//     res.writeHead(200, {"Content-Type" : "text/plain"})
//     res.end("Hello there, This is about page")
//    } else if (req.url === "/product") {
//     res.writeHead(200, {"Content-Type" : "text/plain"})
//     res.end("Hello there, This is product page")
//    } else {
//     res.writeHead(404, {"Content-Type" : "text/plain"})
//     res.end("Page not found")
//    }
// })

// server.listen(9999, () => {
//     console.log("server running");
// })


// To install nodemon, do the below on terminal
// npm install -g nodemon
// npm init -y


const server = http.createServer((req, res) => {
    if (req.url == "/") {
        fs.readFile(path.join(__dirname, "public", "index.html"), (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end("Page not found!")
            } else {
                res.writeHead(200, {"Content-Type" : "text/html"})
                res.end(data)
            }
        })
    } else if (req.url == "/style.css") {
        fs.readFile(path.join(__dirname, "public", "style.css"), (err, data) => {
            if (err) {
                res.writeHead(404)
                res.end("Stylesheet not found")
            } else {
                res.writeHead(200, {"Content-Type" : "text/css"});
                res.end(data)
            }
        })
    } else if (req.url === "/img1.jpg") {
        fs.readFile(path.join(__dirname, "public", "images", "img1.jpg"), (err, data) => {
            if (err) {
                res.writeHead(404)
                res.end("img1.jpg not found")
            } else {
                res.writeHead(200, {"Content-Type" : "image/jpg"});
                res.end(data)
            }
        })
    } else if (req.url === "/img2.jpg") {
        fs.readFile(path.join(__dirname, "public", "images", "img2.jpg"), (err, data) => {
            if (err) {
                res.writeHead(404)
                res.end("img2.jpg not found")
            } else {
                res.writeHead(200, {"Content-Type" : "image/jpg"});
                res.end(data)
            }
        })
    }
})
 
 server.listen(9999, () => {
     console.log("Server running on port 9999");
 })
 