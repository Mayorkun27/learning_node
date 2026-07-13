// let fs = require("fs");
// const path = require("path");

// const readStr = fs.createReadStream(path.join(__dirname, "Texts", "first.txt"));
// const writeStr = fs.createWriteStream(path.join(__dirname, "Texts", "newsecond.txt"));

// readStr.pipe(writeStr);

// const readStr2 = fs.createReadStream(path.join(__dirname, "Texts2", "me.txt"));
// const writeStr2 = fs.createWriteStream(path.join(__dirname, "Texts2", "me2.txt"));

// readStr2.pipe(writeStr2);
// readStr2.unpipe(writeStr2);

// const readStr3 = fs.createReadStream(path.join(__dirname, "Texts3", "me.txt"));
// const writeStr3 = fs.createWriteStream(path.join(__dirname, "Texts3", "me2.txt"));

// readStr3.pipe(writeStr3);









let fs = require("fs");
let path = require("path");

let readStr4 = fs.createReadStream(path.join(__dirname, "Texts", "first.txt"));
let writeStr4 = fs.createWriteStream(path.join(__dirname, "Texts", "newsecond.txt"));

readStr4.pipe(writeStr4);
readStr4.unpipe(writeStr4);