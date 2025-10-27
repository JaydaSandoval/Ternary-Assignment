//Age < 13 = "Child", < 20 = "Teen", < 60 = "Adu;t", otherwise "Senior" 

const prompt = require('prompt-sync')();

let age = parseInt(prompt("Input your age: "));
let result = (age < 13) ? console.log("Child") :
(age<20) ? console.log("Teen") :
(age<60) ? console.log("Adult") :
console.log("Senior");