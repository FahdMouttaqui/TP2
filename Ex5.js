
function calculer(a, b, operation) {
    return operation(a, b);
}


console.log("Addition (anonyme):",
    calculer(10, 5, function(a, b) {
        return a + b;
    })
);

console.log("Addition (flechee):",
    calculer(10, 5, (a, b) => a + b)
);


console.log("Difference:",
    calculer(10, 5, (a, b) => a - b)
);
