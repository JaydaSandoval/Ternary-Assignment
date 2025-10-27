//Calculate ticket price: Age<12=$8, Age<12=$15.
//Use ternary to assign price

const prompt = require('prompt-sync')();

let age = parseInt(prompt("Enter your age: "));
let result = (age<12) ? console.log("Your ticket costs: $8") : console.log("Your ticket cost: $15");