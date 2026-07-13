//  

// const sub = require('./sub')
// console.log(sub(1100 , 1000));

// const mul = require('./mul')
// console.log(mul(10 , 2));

// const div = require('./div')
// console.log(div(10 , 3));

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

// const {getFullDate, randomColor} = require('./fulldate')
// let days = new Date().getDate()
// let monts = new Date().getMonth()
// switch (monts) {
//     case 0:
//         monts = 'Jan';
//         break;
//     case 1:
//         monts = 'Feb';
//         break;
//     case 2:
//         monts = 'Mar';
//         break;
//     case 3:
//         monts = 'Apr';
//         break;
//     case 4:
//         monts = 'May';
//         break;
//     case 5:
//         monts = 'Jun';
//         break;
//     case 6:
//         monts = 'Jul';
//         break;
//     case 7:
//         monts = 'Aug';
//         break;
//     case 8:
//         monts = 'Sept';
//         break;
//     case 9:
//         monts = 'Oct';
//         break;
//     case 10:
//         monts = 'Nov';
//         break;
//     case 11:
//         monts = 'Dec';
//         break;
//  };
// let years = new Date().getFullYear()
// console.log(getFullDate(days, monts, years));
// console.log(randomColor());

// let productAPI = require("./demoapi")
// console.log(productAPI);
// console.log(productAPI[2].id);
// console.log(productAPI[2].name);
// console.log(productAPI[2].image);
// console.log(productAPI[2].price);
// productAPI.map((productsName) => {
//     console.log(productsName.name);
// });
// productAPI.forEach((productsName) => {
//     console.log(productsName.price);
// });

// let cateringAPI = require("./cake")
// console.log(cateringAPI);

// let path = require("path");

// let tee = path.join('Summence','BuggyBullions','Taiwo.html')
// console.log(path.basename(tee));
// console.log(path.dirname(tee));
// console.log(path.extname(tee));
// console.log(path.parse(tee));

// const axios = require('axios');

// const word = 'shoe';
// const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

// axios.get(apiUrl)
//   .then((response) => {
//     console.log(response.data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });