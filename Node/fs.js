// file system

const path = require("path")
const fs = require("fs")

// fs.readFile(path.join(__dirname, "text", "note.txt"), "utf-8", (err, data) => {
//     if (err) throw err
//     console.log(data);
// })

// fs.writeFile(path.join(__dirname, "text", "note2.txt"), "New Stuff written", (err) => {
//     if (err) throw err
//     console.log("written succesfully");
// })

// fs.appendFile(path.join(__dirname, "text", "note2.txt"), "\nNew Stuff written and added", (err) => {
//     // \n is used to break to a new line
//     if (err) throw err
//     console.log("appended succesfully");
// })

// fs.rename(path.join(__dirname, "text2", "note.txt"), path.join(__dirname, "text2", "note1.txt"), (err)=>{
//     if (err) throw err
//     console.log("Rename folder success");
// })
// fs.rename(path.join(__dirname, "text2", "note1.txt"), path.join(__dirname, "text2", "note.txt"), (err)=>{
//     if (err) throw err
//     console.log("Re-rename folder success");
// })


// let readText = fs.readFileSync("./text/note1.txt", "utf-8")
// console.log(readText);

// let content =  `Data read from note1: ${readText}. \n Date created ${new Date()}`
// fs.writeFileSync("./text/note2.txt", `${content}`)

// console.log("working on it.....");


// fs.readFile(path.join(process.cwd(), "text", "note2.txt"), "utf-8", (err, data) => {
//     if (err) throw err
//     console.log(data);
// })

// fs.writeFile(path.join(process.cwd(), "text2", "note.txt"), "Writting something new duuurrrrr", (err) => {
//     if (err) throw err
//     console.log("Done, Written successfully");
// })