const array = [1, 2, 3, 4, 5];

const sum1 = array.reduce(
  (accumulator, currentElement) => accumulator + currentElement,
  0
);
console.log(sum1);
