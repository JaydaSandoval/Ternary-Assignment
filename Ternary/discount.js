//Purchse amount>=$100 gets 10% discount, other 0% discount
//Assign discount percentage

const prompt = require('prompt-sync')();

let money = parseInt(prompt("Enter your carts total : $"));
let result = (money >= 100) ? console.log("You got a 10% discount!"): console.log("You are not eligble for the 10% discount!");
