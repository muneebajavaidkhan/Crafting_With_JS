const products = [
    {
        name: "Shirt",
        price: 1500,
        inStock : true
    },
    {
        name: "Shoes",
        price: 2500,
        inStock : false
        
    },
    {
       name:"Bags",
       price:null
    }
]
const available = products.filter(product=>product.inStock).map(product=>({
    product,
    price:product.price ?? 1000, //default price if missing

}));
console.log(available);