const prompt = require("prompt-sync")();
let color = prompt("entrer un couleur en muniscule ")
switch (color){
    case "rouge":
        console.log("arret")
        break;
    case "jaune" :
        console.log("preparer-vous")
        break;
    case "vert":
        console.log("allez")
        break;
    default:
        console.log("le couleur n'est pas la")

}