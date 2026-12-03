// DSA 1: Check if an array is sorted in ascending order. [1,2,2,5] -> true, [3,1] -> false
function checkSorted(arr) {
  if (arr.length === 0) return null;

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }

  return true;
}

console.log(checkSorted([1, 2, 2, 5])); 
console.log(checkSorted([3, 1]));       
console.log(checkSorted([2,2,2,2,2,]));        

// DSA 2: Find the second largest element. [10, 5, 8, 10] -> 8
function findSecLarge(arr){
    if(arr.length == 0) return null;
   let first = -Infinity;
  let second = -Infinity;
    for(let i=0; i<arr.length; i++){
     const num = arr[i]
     if(num > first){
       second = first
       first = num
     }else if(num>first && num> second ){
      second = num
     }
    }
    return second
}
console.log(findSecLarge([10, 5, 8, 10]));