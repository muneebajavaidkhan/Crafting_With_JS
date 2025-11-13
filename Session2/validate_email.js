const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

const email = "test@example.com";

const isValidEmail = emailRegex.test(email);

if(isValidEmail) {
    console.log("Valid email");
} else {
    console.log("Invalid email");
}
//Exact Pattern Match

let matchExact = /^bcat\b$/;

let stringWord = "bcat";

let check = matchExact.test(stringWord);
console.log(check);


let numPatt = /^[0][3][0-9]{2}[-][0-9]{7}$/;
let number = "0325-1234567";
let checkNum = numPatt.test(number);
console.log(checkNum);

//greedy quantifiers
let text = "<p>Hello</p><p>World</p>";
let checkgreedy = text.match(/<p>.*<\/p>/g);
console.log(checkgreedy);

//Array Destructing
let arr = [1,2,3];

let [a,b,c] = arr;

console.log("val of a, b, c is: " + a + " " + b + " " + c);
console.log("Value of a is: " + a);
console.log("Value of b is: " + b);
console.log("Value of c is: " + c);


const user = { name: "Ali", age: 22, city: "Lahore" };

const { name, age,city } = user;
console.log(name, age,city); 


const  product = {details:{Name:"Laptop",price:50000},quantity:2};

const {details:{Name,price},quantity} = product;

console.log(Name);
console.log(price);
console.log(quantity)
