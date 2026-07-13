const formbody = document.getElementById("formbody")
const formbtom = document.getElementById("formbtom")
const formtop = document.getElementById("formtop")
const formbtn = document.getElementById("formbtn")
const loader = document.getElementById("loader")

const loginEmail = document.getElementById("loginEmail")
const loginPassword = document.getElementById("loginPassword")

function register() {
    loader.style.display = "flex"
    setTimeout(() => {
        window.location.href = "signup.html"
        loader.style.display = "none"
    }, 5000);
}

function logIn() {
    loader.style.display = "flex"
    setTimeout(() => {
        window.location.href = "login.html"
        loader.style.display = "none"
    }, 5000);
}

function refresh() {
    loader.style.display = "flex"
    setTimeout(() => {
        window.location.href = "login.html"
        loader.style.display = "none"
    }, 5000);
}

function resetPass() {
    loader.style.display = "flex"
    setTimeout(() => {
        window.location.href = "Resetpassword.html"
        loader.style.display = "none"
    }, 5000);
}

function proceed() {
    if (loginEmail.value === "admin@gmail.com" && loginPassword.value === "admin") {
        window.location.href = "admindash.html"
        console.log("dones");
    }
}