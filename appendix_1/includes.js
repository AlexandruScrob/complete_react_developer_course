const myArray = [1, 2, 3, 4, 5];

console.log(myArray.includes(3));

o1 = { id: 1 };
o2 = { id: 2 };
o3 = { id: 3 };
const newArray = [o1, o2, o3];

console.log(myArray.includes(2, 1));

// true
console.log(newArray.includes(o1));

o4 = { id: 1 };

// false
console.log(newArray.includes(o4));
