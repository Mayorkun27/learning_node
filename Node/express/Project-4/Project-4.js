let shop = document.querySelector("#shop");
let cart = document.querySelector("#cart");
let closeCart = document.querySelector("#closeCart");
let search = document.querySelector("#search");
let searchInput = document.querySelector("#search-input")

shop.onclick = function (e) {
  e.preventDefault();
  cart.style.right = "0%";
  shop.style.visibility = "hidden";
};

closeCart.onclick = function (e) {
  e.preventDefault();
  cart.style.right = "-27%";
  shop.style.visibility = "visible";
};

search.onclick = function (e) {
    e.preventDefault();
    searchInput.classList.remove("d-none")
    search.style.display = "none"
}