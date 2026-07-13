const http = require('http');
const fs = require("fs");

// const html = fs.readFileSync('./Temp/hero.html', 'utf-8');
// const css = fs.readFileSync('./Temp/hero.css', 'utf-8');
// const img = fs.readFileSync('./Temp/cryptoimage.webp');

// const server = http.createServer((req, res) => {
//   if (req.url === '/hero.css') {
//     res.setHeader('Content-Type', 'text/css');
//     res.end(css);
//   } else if (req.url === '/cryptoimage.webp') {
//     res.setHeader('Content-Type', 'image/webp');
//     res.end(img);
//   } else {
//     res.setHeader('Content-Type', 'text/html');
//     res.end(html);
//   }
// });

const html = fs.readFileSync('./Kenny/index.html', 'utf-8');
const css = fs.readFileSync('./Kenny/style.css', 'utf-8');
const img = fs.readFileSync('./Kenny/Images/HeroImg.png');
const img2 = fs.readFileSync('./Kenny/Images/Tommy_ELi_logo-removebg-preview.png', 'utf-8');
const img3 = fs.readFileSync('./Kenny/Images/humanicon1.jpg');

const server = http.createServer((req, res) => {
  if (req.url === '/style.css') {
    res.setHeader('Content-Type', 'text/css');
    res.end(css);
  } else if (req.url === '/HeroImg.png') {
    res.setHeader('Content-Type', 'image/png');
    res.end(img);
  } else if (req.url === '/Tommy_ELi_logo-removebg-preview.png') {
    res.setHeader('Content-Type', 'image/png');
    res.end(img2);
  }  else if (req.url === '/humanicon1.jpg') {
    res.setHeader('Content-Type', 'image/jpeg');
    res.end(img3);
  } else {
    res.setHeader('Content-Type', 'text/html');
    res.end(html);
  }
});

server.listen(5000, () => {
  console.log('Server running on port 5000');
});