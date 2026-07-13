const fspromise = require("fs").promises
const path = require("path")
const fs = require("node:fs")

// fspromise.writeFile(path.join(__dirname, "file", "text4.txt"), "rstysihouyiyyytijuoj", (err)=>{
//     if(err) throw err
//     console.log("write successful");
// })

// const filestuff = async ()=>{
//     try{
//         const datum = await fspromise.readFile(path.join(__dirname, "file", "text2.txt"), "utf-8")
//         console.log(datum);
//         await fspromise.writeFile(path.join(__dirname, "file", "text2.txt"), "New text entirely")
//         await fspromise.appendFile(path.join(__dirname, "file", "text2.txt"), "New text2 entirely")
//         await fspromise.mkdir("./new2")
//     } catch (err){
//         console.log(err);
//     }
// }

// filestuff()



const readste = fs.createReadStream(path.join(__dirname, "file", "text2.txt"), {encoding: "utf8"});

const writeste = fs.createWriteStream(path.join(__dirname, "file", "newname.txt"))