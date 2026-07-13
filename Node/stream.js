const fs = require("fs");
const path = require("path");

let readStr = fs.createReadStream(path.join(__dirname, "text", "note1.txt"))
let writeStr = fs.createWriteStream(path.join(__dirname, "text", "note2.txt"))

readStr.pipe(writeStr)
// readStr.unpipe(writeStr)