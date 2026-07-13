// FILE SYSTEM
// const { log } = require("console");
let fs = require("fs");

// We have to require path too
let path = require("path");
// fs.readFile(path.join(__dirname, "Texts", "first.txt"), "utf8", (err, data) => {
//     if (err) throw err;
//     console.log(data);
// });
// fs.readFile(path.join(__dirname, 'Texts', 'first.txt'), 'utf-8', (err, data) =>{
//     if (err) throw err;
//     console.log(data);
// })
fs.readFile(path.join(process.cwd(), "Texts", "first.txt"), "utf-8", (err, data) => {
    if (err) throw error;
    console.log(data);
})
fs.writeFile(path.join(__dirname, 'Texts', 'newsecond.txt'), "Timmy Jay", (err) =>{
    if (err) throw err;
    console.log('SUCCESS');
})
fs.appendFile(path.join(__dirname, 'Texts', 'newsecond.txt'), "\nTaiwo", (err) =>{
    if (err) throw err;
    console.log('APPND SUCCESS');
})
fs.appendFile(path.join(__dirname, 'Texts', 'newsecond.txt'), "\nTaiwo", (err) =>{
    if (err) throw err;
    console.log('APPND SUCCESS');
})

// fs.writeFile(path.join(__dirname, "Texts", "second.txt"), "I love you RS", (err) => {
//     if (err) throw err;
//     console.log("SUCCESS");
// });

// fs.appendFile(path.join(__dirname, 'Texts', 'second.txt'),'\nMore than anything', (err) => {
//     if (err) throw err
//     console.log('Append File Success');
// });

// FS Promise
const fspromise = require('fs').promises

// const filestuff = async ()=>{
//     try {
//         const datum = await fspromise.readFile(path.join(__dirname, 'Texts', 'first.txt'), 'utf8')
//         console.log(datum);
//         await fspromise.writeFile(path.join(__dirname, 'Texts', 'third.txt'), 'Hello Timmy')
//         await fspromise.appendFile(path.join(__dirname, 'Texts', 'third.txt'), '\nHello Timmy')
//         await fspromise.mkdir('./Texts2')
//         await fspromise.writeFile(path.join(__dirname, 'Texts2', 'me.txt'), 'Hello Timmy')
//         await fspromise.appendFile(path.join(__dirname, 'Texts2', 'me.txt'), '\nHello Timmy')
//     } catch (error) {
//         console.log(error);
//     }
// }
// filestuff()
const filestuff2 = async () => {
    try {
        const two = await fspromise.readFile(path.join(__dirname, 'Texts', 'first.txt'), 'utf8')
        console.log(two);
        await fspromise.writeFile(path.join(__dirname, 'Texts', 'newsecond.txt'), 'Roseline')
        await fspromise.appendFile(path.join(__dirname, 'Texts', 'newsecond.txt'), '\nRoseline')
        // await fspromise.mkdir('./Texts4')
    } catch (error) {
        console.log(error);
    }
}
filestuff2();

// const readstr = fs.createReadStream(path.join(__dirname, 'Texts', 'third.txt'), {encoding: 'utf8'});
// const writestr = fs.createWriteStream(path.join(__dirname, 'Texts', 'fouth.txt'));

// readstr.pipe(writestr);

