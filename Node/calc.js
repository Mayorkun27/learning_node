const sub = function (a, b) {
    return a - b
}
const add = function (a, b) {
    return a + b
}
const div = function (a, b) {
    return a / b
}
const mul = function (a, b) {
    return a * b
}

module.exports = {sub, add, div, mul}


// function ranNum() {
//     let Fp = document.querySelector(".first")
//     const nums = [2, 3, 4, 5, 6, 7];
//     let random = Math.floor(Math.random()*nums.length)
//     Fp.innerText = `Lucky Number is ${nums[random]}`
// }

// module.exports = ranNum;

// function powerSwitch() {
//     let Fd = document.querySelector(".firstdiv");
//     Fd.classList.toggle = "on"
// }

// module.exports = powerSwitch;

// function ageChecker() {
//     let Fi = document.querySelector(".firstinput");
//     if(Fi.value <= 17 && Fi.value >=0){
//         alert("minors not allowed");
//     }else if(Fi.value >= 18 && Fi.value <= 49){
//         alert("Welcome");
//     }else if(Fi.value >= 50){
//         alert("Oldies not allowed");
//     }else{
//         alert("Input valid credentials")
//     }
// }

// module.exports = ageChecker;


// let Si = document.querySelector(".secondinput")
// let Ti = document.querySelector(".thirdinput")

// function DtoN( ) {
//     let output = (parseFloat(Si.value) * 9/5) + 32;
//     Ti.value = parseFloat(output.toFixed(2));
// }

// function NtoD() {
//     let output = (parseFloat(Ti.value) - 32) / 9/5;
//     Si.value = parseFloat(output.toFixed(2));
// }

// module.exports = {DtoN, NtoD}



