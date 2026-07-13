// fspromise uses async and await instead of fs
// it also uses try and catch error method instead of if statement like normal file system

const path = require("path")
const fsPromise = require("fs").promises

let fileStuff = async () => {
    try {
        let fileRead = await fsPromise.readFile(path.join(__dirname, "text", "note2.txt"), "utf-8")
        console.log(fileRead);
        let fileRead2 = await fsPromise.readFile(path.join(__dirname, "text", "note.txt"), "utf-8")
        console.log(fileRead2);
        await fsPromise.writeFile(path.join(__dirname, "text", "note2.txt"), "writing with fs promise")
        await fsPromise.appendFile(path.join(__dirname, "text", "note2.txt"), "\nfs promise use async and await")
        await fsPromise.mkdir("./text2")
        await fsPromise.rename(path.join(__dirname, "text2", "note.txt"), path.join(__dirname, "text2", "note01.txt"))
        // await fsPromise.mkdir("./text3")
    } catch (error) {
        console.log(error);
    }
}

fileStuff()
