const http = require('http');

// const server = http.createServer((req, res) => {
//     if (req.url === '/') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' })
//         res.end('Welcome to the home page!')
//     } else if (req.url === '/about') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' })
//         res.end('This is the about page.')
//     } else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' })
//         res.end('Page not found.')
//     }
// })

// server.listen(3000, () => {
//     console.log('Server is listening on port 3000...')
// })
// const server = http.createServer((req, res) => {
//     if (req.url == "/") {
//         res.writeHead(200, {"Content-Type" : "text/html"})
//         res.end("Welcome to my page")
//     } else if (req.url == "/aboutpage") {
//         res.writeHead(200, {"Content-Type" : "text/html"})
//         res.end("Welcome to my about page")
//     }
// })
// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// })

const server = http.createServer( (req, res) => {
    if (req.url == "/") {
        res.writeHead(200, {"Content-Type" : "text/plain"})
        res.end("Hello world")
    } else{
        res.writeHead(404, {"Content-Type" : "text/plain"})
        res.end("page not found")
    }
});
server.listen(9999, () => {
    console.log("server running");
})