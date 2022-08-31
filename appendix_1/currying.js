const multiply = (a, b) => a * b;

console.log(multiply(3, 4));
const curriedMlutiply = (a) => (b) => a * b;

console.log(curriedMlutiply(3)(4));

const curriedMluitplyBy5 = curriedMlutiply(5);
console.log(curriedMluitplyBy5(3));
