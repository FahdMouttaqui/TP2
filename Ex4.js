
const notes = [12, 8, 15, 6, 18, 10, 14];


const calculerMoyenne = function() {
    let somme = 0;

    for (let i = 0; i < notes.length; i++) {
        somme += notes[i];
    }

    return somme / notes.length;
};

console.log("Moyenne :", calculerMoyenne());



const estAdmis = (note) => note >= 10;

console.log("12 est admis? :", estAdmis(12));
console.log("8 est admis? :", estAdmis(8));



const notesAdmis = notes.filter((note) => note >= 10);

console.log("Notes admises :", notesAdmis);



const nouvellesNotes = notes.map((note) => Math.min(note + 1, 20));

console.log("Nouvelles notes :", nouvellesNotes);


console.log("Toutes les notes :");

notes.forEach((note) => {
    console.log(note);
});
