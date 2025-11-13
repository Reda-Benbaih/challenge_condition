const prompt = require("prompt-sync")();
let note = parseInt(prompt("entrer la note : "))
if (note <= 100 && note >= 90){
    console.log("A")
}else if (note < 90 && note >= 80){
    console.log("B")
}else if (note < 80 && note >= 70){
    console.log("C")
}else if (note < 70 && note >=60){
    console.log("D")
}else if (note < 60){
    console.log("")
}else {
    console.log("tu doix entrer une note")
}