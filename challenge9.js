const prompt = require("prompt-sync")();
let number = parseInt(prompt("entrer un nombre : "))
if(number % 3 ==0  && number % 5 == 0){
    console.log("FIZZBUZZ")
}else if (number % 5 == 0){
    console.log("BUZZ")
}else if (number % 3 == 0){
    console.log("FIZZ")
}else {
    console.log(number)
}