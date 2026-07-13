// const http = require('http');
// const fs = require("fs");

// const server = http.createServer((req, res) => {
//     if (req.url == "/") {
//         res.writeHead(200, {"Content-Type" : "image/png"})
//         const text = '<h1>Welcome to my page</h1>'
//         const image = fs.readFileSync('./Images/Five.png')
//         res.end(text + image)
//     } else if (req.url == "/aboutpage") {
//         res.writeHead(200, {"Content-Type" : "text/html"})
//         res.end("Welcome to my about page")
//     }
// })

// server.listen(4000, () => {
//     console.log("Server running on port 4000");
// })

const http = require('http');
const fs = require("fs");
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' })
        const text = '<h1>Welcome to my page</h1>'
        const image = fs.readFileSync('./Images/Two.jpeg')
        const video = fs.readFileSync('./Images/video_0618_124418.mp4')
        const audio = fs.readFileSync('./Images/FC Barcelona - Cant del Barca.mp3')
        res.write(text)
        res.write('<img src="data:image/jpeg;base64,' + image.toString('base64') + '" width="200px">')
        res.write('<br>')
        res.write('<video src="data:video/mp4;base64, ' + video.toString('base64') + '" autoplay muted controls width="300px" height="200px"></video>')
        res.write('<br>')
        res.write('<audio src="data:audio/mp3;base64,' + audio.toString('base64') + '" loop controls></audio>')
        res.end()
    } else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' })
        res.end('<h1>Welcome to my about page</h1>')
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' })
        res.end('Page not found.')
    }
})

server.listen(4000, () => {
    console.log('Server running on port 4000')
})