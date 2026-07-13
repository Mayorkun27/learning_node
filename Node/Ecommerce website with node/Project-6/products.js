const itemRow = document.querySelector(".item-row");
const productBtn = document.querySelectorAll("#prodpage")

// Product data organized by category
const productsByCategory = {
    chairs : [
        {
            id: "one",
            name: "Furniture 01",
            price: 4000,
            src: "images/img2.png"
        },
        {
            id: "two",
            name: "Furniture 02",
            price: 4000,
            src: "images/img16.png"
        },
        {
            id: "three",
            name: "Furniture 03",
            price: 4000,
            src: "images/img17.png"
        },
        {
            id: "four",
            name: "Furniture 04",
            price: 4000,
            src: "images/img3.png"
        },
        {
            id: "five",
            name: "Furniture 05",
            price: 4000,
            src: "images/img4.png"
        },
        {
            id: "six",
            name: "Furniture 06",
            price: 4000,
            src: "images/img5.png"
        }
    ],
    tables : [
        {
            id: "one",
            name: "Table 01",
            price: 6000,
            src: "images/img9.png"
        },
        {
            id: "two",
            name: "Table 02",
            price: 6000,
            src: "images/img10.png"
        },
        {
            id: "three",
            name: "Table 03",
            price: 6000,
            src: "images/img11.png"
        },
        {
            id: "four",
            name: "Table 04",
            price: 6000,
            src: "images/img14.png"
        }
    ],
    stools : [
        {
            id: "one",
            name: "Furniture 01",
            price: 2000,
            src: "images/img12.png"
        },
        {
            id: "two",
            name: "Furniture 02",
            price: 2000,
            src: "images/img13.png"
        }
    ],
    sofas : [
        {
            id: "one",
            name: "Furniture 01",
            price: 2000,
            src: "images/img15.png"
        }
    ],
    bedFrames : [
        {
            src: "",
            alt: "BED FRAME",
            name: "COMING SOON",
            price: "AFFORDABLE AS ALWAYS"
        }
    ],
    sets : [
        {
            id: "one",
            name: "Furniture 01",
            price: 8000,
            src: "images/img6.png"
        },
        {
            id: "two",
            name: "Furniture 02",
            price: 10000,
            src: "images/img8.png"
        }
    ]
    // Define other categories similarly...
};

// Function to add different categories when toggled
function init() {
    // Initially render products from the 'chairs' category
    renderProducts('chairs');

    // Event listeners to add chairs category items to home page
    document.getElementById("viewChairs").addEventListener("click", () => renderProducts('chairs'));
    // Event listeners to add tables category items to home page
    document.getElementById("viewTables").addEventListener("click", () => renderProducts('tables'));
    // Event listeners to add stools category items to home page
    document.getElementById("viewStools").addEventListener("click", () => renderProducts('stools'));
    // Event listeners to add sofas category items to home page
    document.getElementById("viewSofas").addEventListener("click", () => renderProducts('sofas'));
    // Event listeners to add frames category items to home page
    document.getElementById("viewFrames").addEventListener("click", () => renderProducts('bedFrames'));
    // Event listeners to add sets category items to home page
    document.getElementById("viewSets").addEventListener("click", () => renderProducts('sets'));
}

// Initialize the products once page loads
init();

let openShopping = document.querySelectorAll(".shopping");
let closeShopping = document.querySelector(".closeshopping");
let listCard = document.querySelector(".listcard");
let total = document.querySelector(".total");
let quantity = document.querySelectorAll(".quantity");
let cartCard = document.querySelector(".cart-card");

//Function to open the cart section
openShopping.forEach(element => {
    element.addEventListener('click', () => {
        cartCard.classList.add('switch');
    });
});

//Function to close the cart section
closeShopping.addEventListener('click', () => {
    cartCard.classList.remove('switch');
});

let listCards =[];

// Function to render products based on category
function renderProducts(category) {
    itemRow.innerHTML = "";
    
    productsByCategory[category].forEach(product => {
        const newDiv = document.createElement('div');
        newDiv.classList = 'col col-lg-4 col-md-6 col-12 mt-5 mx-auto';
        newDiv.innerHTML = `
            <div class="card item">
                <div class="card-top p-3">
                    <p>NEW</p>
                    <div class="img-fluid">
                        <img src="${product.src}" alt="..." class="img-fluid">
                    </div>
                    <button class="btn text-capitalize bg-dark text-light" onclick="addToCart('${category}', '${product.id}')">Add to cart<i class="fa fa-plus ms-2"></i></button>
                </div>
                <div class="card-btom text-center py-3">
                    <h6 class="m-0">${product.name}</h6>
                    <p class="m-0">$${product.price.toLocaleString()}</p>
                </div>
            </div>
        `;
        itemRow.appendChild(newDiv);
    });
}

// Function to add a product to the cart
function addToCart(category, productId) {
    // Here you would add the product to the cart logic
    console.log(`Product with ID ${productId} from category ${category} added to cart.`);
    const product = productsByCategory[category][productId];
    if (!product) return;

    const key = `${category}-${productId}`;
    if (!listCards[key]) {
        listCards[key] = { ...product, quantity: 1 };
    }
    reloadCard();
    
    // Show the pop-up message
    const popup = document.getElementById('popup');
    popup.style.display = 'flex';

    // Hide the pop-up message after a short delay
    setTimeout(() => {
        popup.style.display = 'none';
    }, 500);
}

// Function to reload and display the added products to the cart section
function reloadCard() {
    listCard.innerHTML = ``;
    let count = 0;
    let totalPrice = 0;
    Object.values(listCards).forEach((value, key) => {
        totalPrice += value.price * value.quantity;
        count += value.quantity;

        if (value != null) {
            let newDiv = document.createElement('li');
            newDiv.innerHTML = `
                <div class="img-fluid">
                    <img src="${value.src}" alt="" class="img-fluid">
                </div>
                <p class="m-0">${value.name}</p>
                <h6 class="m-0">$${(value.price * value.quantity).toLocaleString()}</h6>
                <div>
                    <button onclick="changeQuantity('${key}', ${value.quantity - 1})">-</button>
                    <div class="count">${value.quantity}</div>
                    <button onclick="changeQuantity('${key}', ${value.quantity + 1})">+</button>
                </div>
            `;
        listCard.appendChild(newDiv);
        }
    });

    total.innerText = `Proceed {$${totalPrice.toLocaleString()}}`;
    quantity.forEach(element => {
        element.innerText = count;
    });
}

// // Function to adjust the quantity on the cart page
function changeQuantity(key, quantity) {
    if (quantity <= 0) {
        delete listCards[key];
    } else {
        listCards[key].quantity = quantity;
    }
    reloadCard();
}
















































// //Function to add to the cart section
// function addToCard(key) {
//     if (listCards[key] == null) {
//         listCards[key] = {...chairs[key]||tables[key], quantity : 1};
//     }
//     reloadCard();

//     // Show the pop-up message
//     var popup = document.getElementById('popup');
//     popup.style.display = 'flex';

//     // Hide the pop-up message after a short delay
//     setTimeout(function() {
//         popup.style.display = 'none';
//     }, 500);
// }

// //Function to reload and display the added products to the cart section
// function reloadCard() {
//     listCard.innerHTML = ``;
//     let count = 0;
//     let totalPrice = 0;
//     listCards.forEach((value, key) => {
//         totalPrice = totalPrice + value.price;
//         count = count + value.quantity;

//         if (value != null) {
//             let newDiv = document.createElement('li');
//             newDiv.innerHTML = `
//                 <div class="img-fluid">
//                     <img src="${value.src}" alt="" class="img-fluid">
//                 </div>
//                 <p class="m-0">${value.name}</p>
//                 <h6 class="m-0">$${value.price}</h6>
//                 <div>
//                     <button onclick="changeQuantity(${key}, ${value.quantity - 1})">-</button>
//                     <div class="count">${value.quantity}</div>
//                     <button onclick="changeQuantity(${key}, ${value.quantity + 1})">+</button>
//                 </div>
//             `;
//             listCard.appendChild(newDiv);
//         }
//     })
//     total.innerText = `Proceed {$${totalPrice.toLocaleString()}}`;
//     quantity.forEach(element => {
//         element.innerText = count;
//     });
// }

// //Function to adjust the quantity on the cart page
// function changeQuantity(key, quantity) {
//     if (quantity == 0) {
//         delete listCards[key];
//     }else {
//         listCards[key].quantity = quantity;
//         listCards[key].price = quantity * chairs[key].price;
//     }
//     reloadCard();
// } 