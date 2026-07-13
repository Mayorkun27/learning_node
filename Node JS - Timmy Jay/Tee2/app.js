// const add = require('./add')
// console.log(add(10));

// const sub = require('./sub')
// console.log(sub(10));

// const mul = require('./mul')
// console.log(mul(10));

// const div = require('./div')
// console.log(div(10));

// const greet = require('./greet')
// console.log(greet('Taiwo'));

// const day = require('./day')
// var date = new Date().getDay()
//  switch (date) {
//     case 0:
//        console.log(day('Sunday')); 
//         break;
//     case 1:
//         console.log(day('Monday'))
//         break;
//     case 2:
//         console.log(day('Tuesday'));
//         break;
//     case 3:
//         console.log(day('Wednesday'));
//         break;
//     case 4:
//         console.log(day('Thursday'));
//         break;
//     case 5:
//         console.log(day('Friday'));
//         break;
//     case 6:
//         console.log(day('Saturday'));
//         break;
//  };

//  const months = require('./month')
//   let month = new Date().getMonth()
//  switch (month) {
//     case 0:
//         console.log(months('January'));
//         break;
//     case 1:
//         console.log(months('Febuary'));
//         break;
//     case 2:
//         console.log(months('March'));
//         break;
//     case 3:
//         console.log(months('April'));
//         break;
//     case 4:
//         console.log(months('May'));
//         break;
//     case 5:
//         console.log(months('June'));
//         break;
//     case 6:
//         console.log(months('July'));
//         break;
//     case 7:
//         console.log(months('August'));
//         break;
//     case 8:
//         console.log(months('September'));
//         break;
//     case 9:
//         console.log(months('October'));
//         break;
//     case 10:
//         console.log(months('November'));
//         break;
//     case 11:
//         console.log(months('December'));
//         break;
//  };


//PATH
//path.join is to construct a path
let path = require("path");

// console.log(path.join('C:','Timmy','Taiwo','Kenny','Tee','One.html'));

// let tee = path.join('Summence','BuggyBullions','Taiwo.html')
// console.log(path.basename(tee));
// console.log(path.dirname(tee));
// console.log(path.extname(tee));
// console.log(path.parse(tee));


//FILESYSTEM
const fs = require("fs") 
// fs.readFile(path.join(__dirname, 'Tee', 'text.txt'),'utf8', (err, data) => {
//     if (err) throw err
//     console.log(data);
// })
// fs.writeFile(path.join(__dirname, 'Tee', 'text2.txt'),'I am not good', (err) => {
//     if (err) throw err
//     console.log('Write File Success');
// })
// fs.appendFile(path.join(__dirname, 'Tee', 'text2.txt'),'\nI am not good', (err) => {
//     if (err) throw err
//     console.log('Append File Success');
// })
  


const fspromise = require('fs').promises

// const filestuff = async ()=>{
//     try {
//         const datum = await fspromise.readFile(path.join(__dirname, 'tee', 'text.txt'), 'utf8')
//         console.log(datum);
//         await fspromise.writeFile(path.join(__dirname, 'tee', 'text.txt'), 'Hello Timmy')
//         await fspromise.appendFile(path.join(__dirname, 'tee', 'text.txt'), '\nHello Timmy')
//         await fspromise.mkdir('./Tee2')
//     } catch (error) {
//         console.log(error);
//     }
// }
// filestuff()

const readstr = fs.createReadStream(path.join(__dirname, 'tee', 'text.txt'), {encoding: 'utf8'});
const writestr = fs.createWriteStream(path.join(__dirname, 'tee', 'texty.txt'));

readstr.pipe(writestr)