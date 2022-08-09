function addTo80(n) {
  return n + 80;
}

console.log(addTo80(5));

let cache = {};

function memoizedAddTo80(n) {
  if (!(n in cache)) {
    cache[n] = n + 80;
  }
  return cache[n];
}

console.log(memoizedAddTo80(5));
console.log(cache);

console.log(memoizedAddTo80(6));
console.log(cache);
