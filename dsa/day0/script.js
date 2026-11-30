//DSA 1: Reverse a string

 function reverseStr(str){
    return str.split("").reverse().join("")
 }
 console.log(reverseStr("Hello"));
 

//DSA 1: Check palindrome string
function checkPalindrome(palindr){
    
    let result;
    let inp1 = palindr.split("").reverse().join("")
    if(inp1===palindr){
        result = "the string is palindrome"
    } else{
        result= "the str is not palindrome"
    }
    return result;
}
console.log(checkPalindrome("Madam"));

 
 
 
 