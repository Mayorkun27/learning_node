// const sub = function (a, b) {
//     return a - b
// }

// module.exports = sub


const {sub, add, div, mul}= require("./calc")

console.log(add(6,3));
console.log(sub(6,3));
console.log(div(6,3));
console.log(mul(6,3));

