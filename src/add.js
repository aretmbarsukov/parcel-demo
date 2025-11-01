export function add(a, b) {
  return a + b;
}

const result = add(2, 3);
document.body.innerHTML = `<h1>2 + 3 = ${result}</h1>`;
console.log("2 + 3 =", result);
