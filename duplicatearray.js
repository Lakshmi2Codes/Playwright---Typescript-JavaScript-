// array declaration
let arr = [1, 2, 3, 2, 4, 5, 1, 4, 9, 7];
//index    0  1  2  3  4  5  6  7  8  9
//length   1  2  3  4  5  6  7  8  9  10
// length
console.log("Length:", arr.length); 
// to check index value
console.log("Index of 2:", arr.indexOf(2)); 
console.log("Index of 1:", arr.indexOf(1)); 
// includes() - check if element exists
console.log("Includes 4:", arr.includes(4)); 
console.log("Includes 99:", arr.includes(99)); 
// filter() - find duplicates
function findDuplicates(arr) {
  return arr.filter((item, index) => arr.indexOf(item) !== index);
}
console.log("Duplicates:", findDuplicates(arr)); 
