const prompt = require("prompt-sync")();
let password = prompt("entrer le mot de passe : ")
const contientChiffre = /\d/.test(motDePasse);
const contientSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(motDePasse);

if (password.length < 6);{
    console.log("le mot de passe est fable")
}else if (password.length >= 6 && contientChiffre ){
    console.log("le mot de passe est moyenne")
}else if (password.length >= 8 && contientChiffre && contientSpecial){
    console.log("le mot de passe est fort")
}