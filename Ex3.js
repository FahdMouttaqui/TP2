const bonjour = (nom) => "Bonjour " + nom;
console.log(bonjour("Ali")); 

var a = 15;
var b = 19;

console.log("a=15");
console.log("b=19");

const multiplier = (a, b) => a * b;
const estMajeur=(n)=>n>=18;
console.log("a*b= " + multiplier(a, b));
console.log("a est Majeur? " + estMajeur(a));
console.log("b est Majeur? " + estMajeur(b));

var TVA=0.2;
const calculerPrixTTC=(prixHT)=>prixHT*TVA;
console.log("Prix TTC de 100dh: " + calculerPrixTTC(100));

