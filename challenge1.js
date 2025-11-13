const prompt = require("prompt-sync")();
let nombre = parseInt(prompt("entrer un nombre :"))
if (nombre % 2 == 0){
    console.log("le nombre ",nombre," est pair");
}   else{
    console.log("le nombre ",nombre,"est impair");
} 
