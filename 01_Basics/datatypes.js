//Primitive

//7 types: String, Number, Boolean, Null, Undefined, Symbol, BigInt
const score =  100;
const scoreValue =  100.3;
const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol("123")
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 45433445666788n



//Reference Types (Non Primitive)

//Arrays, Objects, Functions

const heros = ["Shaktimaan", "naagraj", "doga"];

let obj = {
    name: "Pooja",
    age : 26,
}

const myFunction = function(){
    console.log("Hello World");
    
}
console.log(typeof anotherId);

//**************************************************************
//Stack(Primitive) & Heap Memory(Non-Primitive)

let myYoutubename = "Poojavibes"
let anothername = myYoutubename;
anothername = "chaiaurcode"
console.log(myYoutubename);
console.log(anothername);

let userOne = {
    email: "usergoogle.com",
    upi: "user@ybl"
}

let userTwo = userOne
userTwo.email = "pooja@google.com" 
console.log(userOne.email);
console.log(userTwo.email);

