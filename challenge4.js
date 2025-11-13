const prompt = require("prompt-sync")();
let x = parseInt(prompt("entrer le premier nombre"))
let y = parseInt(prompt("entrer le deuxieme nombre"))
if (x > y){
    console.log("le plus grang est " , x)
}else if (x < y){
    console.log("le plus grand est ", y)
}else {
    console.log("les nombres sont egaux")
}