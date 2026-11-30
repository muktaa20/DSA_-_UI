//DSA 1: Find the largest number in an array. Example: [3, 9, 2, 7] -> 9function secLarg(arr){
function largeNo(arr) {
    if (arr.length === 0) return null;
    max = arr[0]
   arr.forEach((elem) => {
if (elem > max) {
    max = elem
}
   }) 
   return max

}
console.log(largeNo([12,1, 2, 3, 4, 5, 6,7,9,99,97,7]));
console.log(largeNo([]));



//DSA 2: Find the smallest number in an array. Example: [5, 1, 8] -> 1
function smallNo(arr) {
    if (arr.length === 0) return null;
    let min = arr[0];
    arr.forEach((elem) =>{
        if(elem<min){
            min = elem
        }
    })
    return min
}
console.log(smallNo([1, 2, 3, 4, 5, 6,7,9,99,97,7]));
console.log(smallNo([]));


// DSA 3: Find the sum of all elements of an array. Example: [1, 2, 3, 4] -> 10
function sumOfArr(arr) {
  return arr.reduce((prev, next) => prev + next);
}
console.log(sumOfArr([1,2,3,4]));

// DSA 4: Count how many numbers in an array are even and how many are odd. [1,2,3,4,5] -> even 2, odd 3
function findEvenAndOdd(arr) {
  let even = 0;
  let odd = 0;
  arr.forEach((element) => {
    if (element % 2 === 0) {
      even++; 
    } else {
      odd++;
    }
  });
  return {even, odd}  
}
console.log(findEvenAndOdd([1, 2, 3, 4, 5, 6,7,9,99,97,7]));
