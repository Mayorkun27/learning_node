const axios = require('axios');

//TO get API
const apiUrl = 'https://fakestoreapi.com/products';

axios.get(apiUrl)
.then(response =>{
    let data = response.data
    data.forEach(data => {
        console.log(data);
    });
})
.catch(error =>{
    console.log(error);
})

// //To Update and Post
axios.post(apiUrl, {
    title: 'Timmy Shirt',
    price: 100,
    description: 'Nice and Good'
})
.then(response => {
    console.log(response.data);
})
.catch(error => {
    console.log(error);
});

//To delete
const apiUrl3 = 'https://fakestoreapi.com/products/21';

axios.delete(apiUrl3)
.then(response => {
    console.log(response.data);
})
.catch(error => {
    console.log(error);
});

const apiUrl4 = 'https://fakestoreapi.com/products/1';

axios.put(apiUrl4, {
    title: 'New'
})
.then(response => {
    console.log(response.data);
})
.catch(error => {
    console.log(error);
});