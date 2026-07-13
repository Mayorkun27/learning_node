let greet = require("./greet")
let { add } = require("./math")
let { sub } = require("./math")
// STRING
console.log("A string");

// NUMBER
console.log(3+5);
// BOOLEAN
console.log(true);

// OBJECT
person = {
    age: 23,
    fname: "Rukayat"
}
console.log(person);

// ARRAY
var arr = [12,56,43]
console.log(arr);
console.log(null);


// ASSOCIATIVE ARRAY
var assoArray = ["Rukayat",34,{department: "Computer science", laptop: "Hewlett Packard"}]
console.log(assoArray);

// FUNCTION
function greeting(name) {
    return "Welcome home " + name
}
console.log(greeting("Tope"));

console.log(greet("Rukayat"));
console.log(add(2,5));
console.log(sub(7,5));