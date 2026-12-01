// Q1. countVowels question
function countVowels(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
       if (str[i] === 'a'  || str[i] === 'e'  || str[i] === 'i'  || str[i] === 'o'  || str[i] === 'u') {
        count++
       }
    }
    return count
}
console.log(countVowels("javascript"))

// Q2. sumArray question
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
        
    }
    return sum;
}
console.log(sumArray([10, 20, 30, 5, 5]));

// Q3. getEvenNumbers question
function getEvenNumbers(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0) {
            result.push(arr[i]);
        }
        
    }
    return result;
}
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));

// filter method 
function getEvenNumbers(arr) {
    return arr.filter((num) => num % 2 === 0);
}

console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));

// Q4. multiplyAll question
function multiplyAll(n) {
    let total = 1;
    for (let i = 1; i <= n; i++) {
       total = total * i;
        
    }
    return total;
}
console.log(multiplyAll(5));

// Q5. countOccurrence question
function  countOccurrence(arr, target) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
       if (arr[i] === target) {
         count ++
       }
        
    }
    return count;
}
console.log(countOccurrence(["apple", "banana", "apple", "orange", "apple"], "apple"));``
