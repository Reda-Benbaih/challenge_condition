const prompt = require("prompt-sync")();
let number = parseInt(prompt("entrer un nombre"))
if (number > 0 ){
    console.log("le nombre est positif")
}else if (number < 0 ){
    console.log("le nombre est negatif")
}else {
    console.log("le nombre est null")
}