// // Cart Function

let openShopping = document.querySelector(".cart-icon");
let closeShopping = document.querySelector(".closeshopping");
let listCard = document.querySelector(".listcard");
let cartS = document.querySelector(".cart-container");
// let quantity = document.querySelector(".quantity");

openShopping.addEventListener('click', () => {
    cartS.style.right = "0%"
});
closeShopping.addEventListener('click', () => {
    cartS.style.right = "-150%"
});


// // Category Drone
// let productsDrone = [
//     {
//         id: 1,
//         name: 'PRODUCT 1',
//         image: 'media/drone1.png',
//         price: 120000
//     },
//     {
//         id: 2,
//         name: 'PRODUCT 2',
//         image: 'media/drone1.png',
//         price: 100000
//     },
//     {
//         id: 3,
//         name: 'PRODUCT 3',
//         image: 'media/drone1.png',
//         price: 150000
//     },
//     {
//         id: 4,
//         name: 'PRODUCT 4',
//         image: 'media/drone1.png',
//         price: 70000
//     },
//     {
//         id: 5,
//         name: 'PRODUCT 5',
//         image: 'media/drone1.png',
//         price: 200000
//     },
//     {
//         id: 6,
//         name: 'PRODUCT 6',
//         image: 'media/drone1.png',
//         price: 250000
//     },
//     {
//         id: 7,
//         name: 'PRODUCT 7',
//         image: 'media/drone1.png',
//         price: 250000
//     },
//     {
//         id: 8,
//         name: 'PRODUCT 8',
//         image: 'media/drone1.png',
//         price: 250000
//     }
// ];

// let listCards = [];

// function initApp () {
//     productsDrone.forEach((value, key) => {
//         let newDiv = document.createElement('div');
//         newDiv.classList.add('product-wrapper');
//         newDiv.innerHTML = `
//             <div class="productcard1">
//                 <div class="product-img">
//                     <img src="${value.image}" class="" alt="">
//                 </div>
//                 <div class="card-body text-center mt-4">
//                     <h5 class="card-title fs-4">${value.name}</h5>
//                     <p class="card-text mt-2">${value.price.toLocaleString()}</p>
//                 </div>
//             </div>
//             <button type="button" class="addtocart-btn py-2 px-2" onclick="addToCard(event, ${key})">Add to Cart</button>
//         `;
//         list1.appendChild(newDiv);
//     })
// }
// initApp();

// function addToCard(event, key) {
//     event.preventDefault();
//     if (listCards[key] == null) {
//         listCards[key] = {...productsDrone[key], quantity: 1};
//     }
//     reloadCard();

//     // Show the pop-up message
//     var popup = document.getElementById('popup');
//     popup.style.display = 'flex';

//     // Hide the pop-up message after a short delay
//     setTimeout(function() {
//         popup.style.display = 'none';
//     }, 1000);
// }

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
//                 <div><img src="${value.image}" alt="" width=""></div>
//                 <div>${value.name}</div>
//                 <div>${value.price.toLocaleString()}</div>
//                 <div>
//                     <button onclick="changeQuantity(${key}, ${value.quantity - 1})">-</button>
//                     <div class="count">${value.quantity}</div>
//                     <button onclick="changeQuantity(${key}, ${value.quantity + 1})">+</button>
//                 </div>
//             `;
//             listCard.appendChild(newDiv);
//         }
//     })
//     total.innerHTML = `Checkout-Total(${totalPrice.toLocaleString()})`;
//     quantity.innerText = count;
// }

// function changeQuantity(key, quantity) {
//     if (quantity == 0) {
//         delete listCards[key];
//     }else {
//         listCards[key].quantity = quantity;
//         listCards[key].price = quantity * productsDrone[key].price;
//     }
//     reloadCard();
// }

// // Category Laptop
// let productsLaptop = [
//     {
//         id: 1,
//         name: 'PRODUCT 1',
//         image: 'media/laptop1.png',
//         price: 120000
//     },
//     {
//         id: 2,
//         name: 'PRODUCT 2',
//         image: 'media/laptop1.png',
//         price: 100000
//     },
//     {
//         id: 3,
//         name: 'PRODUCT 3',
//         image: 'media/laptop1.png',
//         price: 150000
//     },
//     {
//         id: 4,
//         name: 'PRODUCT 4',
//         image: 'media/laptop1.png',
//         price: 70000
//     },
//     {
//         id: 5,
//         name: 'PRODUCT 5',
//         image: 'media/laptop1.png',
//         price: 200000
//     },
//     {
//         id: 6,
//         name: 'PRODUCT 6',
//         image: 'media/laptop1.png',
//         price: 250000
//     },
//     {
//         id: 7,
//         name: 'PRODUCT 7',
//         image: 'media/laptop1.png',
//         price: 250000
//     },
//     {
//         id: 8,
//         name: 'PRODUCT 8',
//         image: 'media/laptop1.png',
//         price: 250000
//     }
// ];

// let listCards2 = [];

// function initApp2 () {
//     productsLaptop.forEach((value, key) => {
//         let newDiv = document.createElement('div');
//         newDiv.classList.add('product-wrapper');
//         newDiv.innerHTML = `
//             <div class="productcard1">
//                 <div class="product-img">
//                     <img src="${value.image}" class="" alt="">
//                 </div>
//                 <div class="card-body text-center mt-4">
//                     <h5 class="card-title fs-4">${value.name}</h5>
//                     <p class="card-text mt-2">${value.price.toLocaleString()}</p>
//                 </div>
//             </div>
//             <button type="button" class="addtocart-btn py-2 px-2" onclick="addToCard(event, ${key})">Add to Cart</button>
//         `;
//         list2.appendChild(newDiv);
//     })
// }
// initApp2(); 

// // Category Phone
// let productsPhone = [
//     {
//         id: 1,
//         name: 'PRODUCT 1',
//         image: 'media/iPhone_14_Pro.png',
//         price: 120000
//     },
//     {
//         id: 2,
//         name: 'PRODUCT 2',
//         image: 'media/iPhone_14_Pro.png',
//         price: 100000
//     },
//     {
//         id: 3,
//         name: 'PRODUCT 3',
//         image: 'media/iPhone_14_Pro.png',
//         price: 150000
//     },
//     {
//         id: 4,
//         name: 'PRODUCT 4',
//         image: 'media/iPhone_14_Pro.png',
//         price: 70000
//     },
//     {
//         id: 5,
//         name: 'PRODUCT 5',
//         image: 'media/iPhone_14_Pro.png',
//         price: 200000
//     },
//     {
//         id: 6,
//         name: 'PRODUCT 6',
//         image: 'media/iPhone_14_Pro.png',
//         price: 250000
//     },
//     {
//         id: 7,
//         name: 'PRODUCT 7',
//         image: 'media/iPhone_14_Pro.png',
//         price: 250000
//     },
//     {
//         id: 8,
//         name: 'PRODUCT 8',
//         image: 'media/iPhone_14_Pro.png',
//         price: 250000
//     }
// ];

// let listCards3 = [];

// function initApp3 () {
//     productsPhone.forEach((value, key) => {
//         let newDiv = document.createElement('div');
//         newDiv.classList.add('product-wrapper');
//         newDiv.innerHTML = `
//             <div class="productcard1">
//                 <div class="product-img">
//                     <img src="${value.image}" class="" alt="">
//                 </div>
//                 <div class="card-body text-center mt-4">
//                     <h5 class="card-title fs-4">${value.name}</h5>
//                     <p class="card-text mt-2">${value.price.toLocaleString()}</p>
//                 </div>
//             </div>
//             <button type="button" class="addtocart-btn py-2 px-2" onclick="addToCard(event, ${key})">Add to Cart</button>
//         `;
//         list3.appendChild(newDiv);
//     })
// }
// initApp3(); 

let me = document.querySelector(".row")
const products = {
    drones: [
        { id: 1, name: 'Drone 1', image: 'media/drone1.png', price: 1 },
        { id: 2, name: 'Drone 2', image: 'media/drone1.png', price: 2 },
        { id: 3, name: 'Drone 3', image: 'media/drone1.png', price: 3 },
        { id: 4, name: 'Drone 4', image: 'media/drone1.png', price: 4 },
        { id: 5, name: 'Drone 5', image: 'media/drone1.png', price: 5 },
        { id: 6, name: 'Drone 6', image: 'media/drone1.png', price: 6 },
        { id: 7, name: 'Drone 7', image: 'media/drone1.png', price: 7 },
        { id: 8, name: 'Drone 8', image: 'media/drone1.png', price: 8 }
    ],
    laptops: [
        { id: 1, name: 'Laptop 1', image: 'media/laptop1.png', price: 1 },
        { id: 2, name: 'Laptop 2', image: 'media/laptop1.png', price: 2 },
        { id: 3, name: 'Laptop 3', image: 'media/laptop1.png', price: 3 },
        { id: 4, name: 'Laptop 4', image: 'media/laptop1.png', price: 4 },
        { id: 5, name: 'Laptop 5', image: 'media/laptop1.png', price: 5 },
        { id: 6, name: 'Laptop 6', image: 'media/laptop1.png', price: 6 },
        { id: 7, name: 'Laptop 7', image: 'media/laptop1.png', price: 7 },
        { id: 8, name: 'Laptop 8', image: 'media/laptop1.png', price: 8 },
    ],
    phones: [
        { id: 1, name: 'Phone 1', image: 'media/iPhone_14_Pro.png', price: 1 },
        { id: 2, name: 'Phone 2', image: 'media/iPhone_14_Pro.png', price: 2 },
        { id: 3, name: 'Phone 3', image: 'media/iPhone_14_Pro.png', price: 3 },
        { id: 4, name: 'Phone 4', image: 'media/iPhone_14_Pro.png', price: 4 },
        { id: 5, name: 'Phone 5', image: 'media/iPhone_14_Pro.png', price: 5 },
        { id: 6, name: 'Phone 6', image: 'media/iPhone_14_Pro.png', price: 6 },
        { id: 7, name: 'Phone 7', image: 'media/iPhone_14_Pro.png', price: 7 },
        { id: 8, name: 'Phone 8', image: 'media/iPhone_14_Pro.png', price: 8 },
    ]
};

// Retrieve cart data from localStorage if available
let cart = JSON.parse(localStorage.getItem('cart')) || {
    drones: {},
    laptops: {},
    phones: {}
};

function addToCart(category, productId) {
    const product = products[category].find(p => p.id === productId);
    if (!product) {
        console.error('Product not found');
        return; // Product not found
    }

    // Update or add product to the cart
    const cartItem = {
        ...product,
        quantity: 1
    };
    if (!cart[category][productId]) {
        cart[category][productId] = cartItem;
    } else {
        cart[category][productId].quantity++;
    }

    // Update cart display
    reloadCart();
}

function reloadCart() {
    listCard.innerHTML = '';
    let totalCount = 0;
    let totalPrice = 0;

    // Iterate over each category
    for (const category in cart) {
        // Iterate over each product in the category
        for (const productId in cart[category]) {
            const cartItem = cart[category][productId];
            totalPrice += cartItem.price * cartItem.quantity;
            totalCount += cartItem.quantity;

            const cartItemElement = document.createElement('li');
            cartItemElement.innerHTML = `
                <div><img src="${cartItem.image}" alt="" width="50"></div>
                <div>${cartItem.name}</div>
                <div>${(cartItem.price * cartItem.quantity).toLocaleString()}</div>
                <div>
                    <button onclick="changeQuantity('${category}', ${productId}, -1)">-</button>
                    <div class="count">${cartItem.quantity}</div>
                    <button onclick="changeQuantity('${category}', ${productId}, 1)">+</button>
                </div>
            `;
            listCard.appendChild(cartItemElement);
        }
    }

    const totalElement = document.querySelector('.total');
    const quantityElement = document.querySelector('.quantity');
    totalElement.textContent = `Checkout-Total($${totalPrice.toLocaleString()})`;
    quantityElement.textContent = totalCount;

    // Store cart data in localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

function changeQuantity(category, productId, delta) {
    const cartItem = cart[category][productId];
    if (!cartItem) return; // Product not in cart

    cartItem.quantity += delta;
    if (cartItem.quantity <= 0) {
        delete cart[category][productId]; // Remove item if quantity is zero or negative
    }
    reloadCart();
}

// Initialize product displays for each category
initCategory('drones', products.drones);
initCategory('laptops', products.laptops);
initCategory('phones', products.phones);

function initCategory(category, productList) {
    const listElement = document.querySelector(`.list-${category}`);
    if (!listElement) {
        console.error(`List element not found for category: ${category}`);
        return;
    }

    productList.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product-wrapper');
        productDiv.innerHTML = `
            <div class="productcard1">
                <div class="product-img">
                    <img src="${product.image}" alt="">
                </div>
                <div class="card-body text-center mt-4">
                    <h5 class="card-title fs-4">${product.name}</h5>
                    <p class="card-text mt-2">${product.price.toLocaleString()}</p>
                </div>
            </div>
            <button type="button" class="addtocart-btn py-2 px-2" onclick="addToCart('${category}', ${product.id})">Add to Cart</button>
        `;
        listElement.appendChild(productDiv);
    });

    // Call reloadCart to display products initially
    reloadCart();
}



// const products = {
//     drones: [
//         { id: 1, name: 'PRODUCT 1', image: 'media/drone1.png', price: 120000 },
//         { id: 2, name: 'PRODUCT 2', image: 'media/drone1.png', price: 100000 }
//     ],
//     laptops: [
//         { id: 1, name: 'PRODUCT 1', image: 'media/laptop1.png', price: 120000 },
//         { id: 2, name: 'PRODUCT 2', image: 'media/laptop1.png', price: 100000 }
//     ],
//     phones: [
//         { id: 1, name: 'PRODUCT 1', image: 'media/iPhone_14_Pro.png', price: 120000 },
//         { id: 2, name: 'PRODUCT 2', image: 'media/iPhone_14_Pro.png', price: 100000 }
//     ]
// };

// const carts = {
//     drones: {},
//     laptops: {},
//     phones: {}
// };

// function addToCart(category, productId) {
//     const product = products[category].find(p => p.id === productId);
//     if (!product) {
//         console.error('Product not found');
//         return; // Product not found
//     }

//     // Update or add product to the cart
//     const cartItem = {
//         ...product,
//         quantity: 1
//     };
//     if (!carts[category][productId]) {
//         carts[category][productId] = cartItem;
//     } else {
//         carts[category][productId].quantity++;
//     }

//     // Update cart display
//     reloadCart();
// }

// function reloadCart() {
//     const listCard = document.querySelector('.listcard');
//     listCard.innerHTML = '';
//     let totalCount = 0;
//     let totalPrice = 0;

//     // Iterate over each category
//     for (const category in carts) {
//         // Iterate over each product in the category
//         for (const productId in carts[category]) {
//             const cartItem = carts[category][productId];
//             totalPrice += cartItem.price * cartItem.quantity;
//             totalCount += cartItem.quantity;

//             const cartItemElement = document.createElement('li');
//             cartItemElement.innerHTML = `
//                 <div><img src="${cartItem.image}" alt="" width="50"></div>
//                 <div>${cartItem.name}</div>
//                 <div>${(cartItem.price * cartItem.quantity).toLocaleString()}</div>
//                 <div>
//                     <button onclick="changeQuantity('${category}', ${productId}, -1)">-</button>
//                     <div class="count">${cartItem.quantity}</div>
//                     <button onclick="changeQuantity('${category}', ${productId}, 1)">+</button>
//                 </div>
//             `;
//             listCard.appendChild(cartItemElement);
//         }
//     }

//     const totalElement = document.querySelector('.total');
//     const quantityElement = document.querySelector('.quantity');
//     totalElement.textContent = `Checkout-Total(${totalPrice.toLocaleString()})`;
//     quantityElement.textContent = totalCount;
// }

// function changeQuantity(category, productId, delta) {
//     const cartItem = carts[category][productId];
//     if (!cartItem) return; // Product not in cart

//     cartItem.quantity += delta;
//     if (cartItem.quantity <= 0) {
//         delete carts[category][productId]; // Remove item if quantity is zero or negative
//     }
//     reloadCart();
// }

// // Initialize product displays for each category
// initCategory('drones', products.drones);
// initCategory('laptops', products.laptops);
// initCategory('phones', products.phones);

// function initCategory(category, productList) {
//     const listElement = document.querySelector(`.list-${category}`);
//     if (!listElement) {
//         console.error(`List element not found for category: ${category}`);
//         return;
//     }

//     productList.forEach(product => {
//         const productDiv = document.createElement('div');
//         productDiv.classList.add('product-wrapper');
//         productDiv.innerHTML = `
//             <div class="productcard1">
//                 <div class="product-img">
//                     <img src="${product.image}" alt="">
//                 </div>
//                 <div class="card-body text-center mt-4">
//                     <h5 class="card-title fs-4">${product.name}</h5>
//                     <p class="card-text mt-2">${product.price.toLocaleString()}</p>
//                 </div>
//             </div>
//             <button type="button" class="addtocart-btn py-2 px-2" onclick="addToCart('${category}', ${product.id})">Add to Cart</button>
//         `;
//         listElement.appendChild(productDiv);
//     });
// }



// Category Function
let dronesWrapper = document.querySelector(".category-wrapper1");
let laptopsWrapper = document.querySelector(".category-wrapper2");
let phonesWrapper = document.querySelector(".category-wrapper3");
let productCategoryBtn1 = document.querySelectorAll("#drones-btn");
let productCategoryBtn2 = document.querySelectorAll("#laptops-btn");
let productCategoryBtn3 = document.querySelectorAll("#phones-btn");

productCategoryBtn1.forEach(drones => {
    drones.addEventListener("click", dronesButton)
    function dronesButton () {
        dronesWrapper.style.display = 'block'
        laptopsWrapper.style.display = 'none'
        phonesWrapper.style.display = 'none'
    }   
});
productCategoryBtn2.forEach(laptops => {
    laptops.addEventListener("click", laptopsButton)
    function laptopsButton () {
        dronesWrapper.style.display = 'none'
        laptopsWrapper.style.display = 'block'
        phonesWrapper.style.display = 'none'
    }   
});
productCategoryBtn3.forEach(phones => {
    phones.addEventListener("click", phonesButton)
    function phonesButton () {
        dronesWrapper.style.display = 'none'
        laptopsWrapper.style.display = 'none'
        phonesWrapper.style.display = 'block'
    }   
});