const prompt = require("prompt-sync")();
let year = parseInt(prompt(" entrer l' annee "))
if (year % 4 == 0 ){
    console.log("l annee est bissextile")
}else {
    console.log("l annee est non bissextile")
}