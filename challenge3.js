const prompt = require("prompt-sync")();
let number = parseInt(prompt("entrer votre age"))
if (number >=18 ){
    console.log("tu es eligible")
}else {
    console.log("tu es non eligible")
}