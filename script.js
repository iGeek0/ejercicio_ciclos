console.log("Entro JS");

const frutas = ["Manzana", "Banana", "Cereza", "Durazno", "Uva"];

console.log(frutas[1]);
console.log(frutas.length);

// Usando un bucle for
for (let index = 0; index < frutas.length; index++) {
    const element = frutas[index];
    // const element = frutas[0];
    // const element = frutas[1];
    // const element = frutas[2];
    // .....
    console.log(`Elemento en el índice${index}: ${element}`);
}

// Usando un bucle forEach
frutas.forEach(fruta => {
    console.log(`Fruta: ${fruta}`);
});

