const bonjour=function(nom){
    return "Bonjour "+nom;
};
console.log(bonjour("Ali"));

var a=2;
var b=5;

console.log("a=2");
console.log("b=5");

const multiplier=function(a,b){
    return a*b;
};

const maximum=function(a,b){
    if(a>b){
        return a;
    }else{
        return b;
    }
};
console.log("a*b= "+multiplier(a,b));
console.log("max(a,b)= "+maximum(a,b));
