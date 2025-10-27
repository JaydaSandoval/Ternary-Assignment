//Day is "Saturday" or "Sunday"="Weekend", otherwise "Weekday"

const prompt = require('prompt-sync')();
let day = parseInt(prompt("Is it the Weekend or Weekday? "));
let result = (day === "Saturday" || day === "Sunday") ? console.log("This is the weekend"):console.log("This is the week day");