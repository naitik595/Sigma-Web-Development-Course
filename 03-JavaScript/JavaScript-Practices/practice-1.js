// Q1. reverseSkip question
function reverseSkip(n) {
    for (let i = n; i >= 1; i--) {
        if (i % 3 !== 0) {
            console.log(i)
        }

    }
}
reverseSkip(10);

// Q2. reverseWord question
function reverseWord(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0;  i--) {
        reversed = reversed + str[i];
    }
    return reversed;
}
console.log(reverseWord("JavaScript"));

// Q3. isPalindrome question
function isPalindrome(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
        
    }
    return str === reversed;
}
console.log(isPalindrome("hello"));

// Q4. findLargest question
function findLargest(arr) {
    let max = arr[0];

    for (let i = 0; i < arr.length; i++) {
       if (arr[i] > max) {
        max = arr[i];
       }
    
        
    }
    return max;
}
console.log(findLargest([12, 89, 5, 42]));