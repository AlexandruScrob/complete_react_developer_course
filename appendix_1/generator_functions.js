function* gen() {
  console.log("a");
  console.log("b");
}

const g = gen();

g.next();

function* gen2(i) {
  yield i;
  yield i + 10;
  return 25;
}

const g2 = gen2(10);

console.log(g2.next()); //{ value: 10, done: false }
console.log(g2.next()); //{ value: 20, done: false }
console.log(g2.next()); //{ value: 25, done: true }
console.log(g2.next()); //{ value: undefined, done: true }
