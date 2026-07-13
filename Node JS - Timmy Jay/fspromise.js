let fsPromise = require("fs").promises;
let path = require("path");

const fileHandler = async () => {
    try {
        // let firstOrder = await fsPromise.readFile(path.join(__dirname, "Texts", "second.txt"), "utf-8")
        // console.log(firstOrder);

        await fsPromise.writeFile(path.join(__dirname, "Texts", "third.txt"), "What is the feeling when you make your first million, can you relate?");

        await fsPromise.appendFile(path.join(__dirname, "Texts", "third.txt"), "\nMad ooooo");

        // await fsPromise.rename(path.join(__dirname, "Texts", "second.txt"), (path.join(__dirname, "Texts", "newsecond.txt")));

        await fsPromise.unlink(path.join(__dirname, "Texts", "fouth.txt"));
    } catch (error) {
        console.log(error);
    }
};
fileHandler();