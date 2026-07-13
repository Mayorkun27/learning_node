//PATH
let path = require('path');

console.log(__dirname);
console.log(__filename);

console.log(path.dirname('/foo/bar/baz/asdf/quux'));
// Returns: '/foo/bar/baz/asdf'

let myPath = path.join("Ogbomoso", "Lautech", "Sumence", "BuggyBillions.html");
console.log(myPath);
console.log(path.dirname(myPath));
console.log(path.basename(myPath));
console.log(path.extname(myPath));
// let myDir = path.dirname(myPath)
// console.log(myDir);
// let myBase = path.basename(myPath)
// console.log(myBase);

