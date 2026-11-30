// DSA 1: Reverse an array. [1, 2, 3] -> [3, 2, 1]
function reverseArr(arr){
    return [...arr].reverse()
}
// console.log(reverseArr([1, 2, 3]));

function reverseArr(arr){
   let left = 0
   let right = arr.length-1;
   while (left<right){
    const temp = arr[left]
    arr[left] = arr[right]
    arr[right]= temp
    left++
    right--
   }
return arr
}
// console.log(reverseArr([1, 2, 3, 3,78,98]));

// DSA 2: Find the average of an array. [2, 4, 6] -> 4
function findAvg(arr){
    if(arr.length == []) return null;
    let sum = arr.reduce((prev, next) => (prev + next,0))
    let avg = sum/arr.length
    return avg
}
console.log(findAvg( [2, 4, 6]));

function findAvg(arr){
    if(arr.length == []) return null;
   let sum = arr.reduce((prev, next) => {
    return prev + next
   })
  let avg = sum/arr.length
  return avg
}
console.log(findAvg( [2, 4, 6,6,6]));
console.log(findAvg( []));
