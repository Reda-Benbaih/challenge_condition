const prompt = require("prompt-sync")();
const user_correct = "admin";
const pswd_correct = "1234";
let user = prompt("donner le nom d'utilisateur : ");
let pswd = prompt("donner le mot de passe : ");
if (user == user_correct && pswd == pswd_correct ){
    console.log("Bienvenue ",user)
}else if (user == user_correct && pswd != pswd_correct){
    console.log("Mot de passe incorrect")
}else {
    console.log("utilisateur inconnu")
}