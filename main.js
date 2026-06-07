const arrayOriginale = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25];

function ordinaArrayRapido(array) {
  const ordineDecrescente = [...array].sort((a, b) => b - a);
  const ordineCrescente = [...array].sort((a, b) => a - b);

  console.log("Decrescente:", ordineDecrescente);
  console.log("Crescente:  ", ordineCrescente);
}

ordinaArrayRapido(arrayOriginale);