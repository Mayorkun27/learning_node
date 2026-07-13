let openNavBtn = document.getElementById("openNav");
let navList = document.getElementById("navList")
let sideBar = document.getElementById("sideBar")
let main = document.getElementById("main")
const loader = document.getElementById("loader")

openNavBtn.onclick = function (event) {
    event.preventDefault();
    navList.style.display = "grid"
    closeNavBtn.style.display = "block"
    openNavBtn.style.display = "none"
    sideBar.style.flex = "2"
    main.style.flex = "3"
}
let closeNavBtn = document.getElementById("closeNav");
closeNavBtn.onclick = function () {
    sideBar.style.flex = "1"
    main.style.flex = "4"
    navList.style.display = "none"
    openNavBtn.style.display = "block"
    closeNavBtn.style.display = "none"
}

let davi = document.querySelector(".davi")
let noti = document.querySelector(".not-icon")

davi.addEventListener("click",()=>{
    const content = document.querySelector(".menu")
    const content2 = document.querySelector(".notification")

    const expanded = content.style.display === 'flex';
    const expanded2 = content.style.display === 'none';

    // Toggle the selected card
    content.style.display = expanded ? 'none' : 'flex';
    content2.style.display = expanded2 ? 'none' : 'none';
})
noti.addEventListener("click",()=>{
    const content = document.querySelector(".notification")
    const content2 = document.querySelector(".menu-fl")

    const expanded = content.style.display === 'flex';
    const expanded2 = content.style.display === 'none';

    // Toggle the selected card
    content.style.display = expanded ? 'none' : 'flex';
    content2.style.display = expanded2 ? 'none' : 'none';
})

let dashboard = document.querySelector("#dashboard")
let products = document.querySelector("#products")
let orders = document.querySelector("#orders")
let customers = document.querySelector("#customers")
let sellers = document.querySelector("#sellers")
let delievery = document.querySelector("#delievery")
let staffs = document.querySelector("#staffs")
let support = document.querySelector("#support")


