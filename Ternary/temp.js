//Tempurature Status
//Assign "Hot" if temperatures > 30, otherwise "Normal"

const prompt = require('prompt-sync')();

let temp = parseInt(prompt("What is the temperature? "))
let result = (temp >=30) ? console.log("Temperature is Hot") : console.log("Temperature is Normal");