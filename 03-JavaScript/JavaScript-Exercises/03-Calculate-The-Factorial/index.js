// By for loop method
function findFactorial(num) {
    let ans = 1;
    for (let i = 1; i <=num; i++) {
        ans = ans * i
        
    }
    return ans
}
console.log(findFactorial(6))
// By reduce method
function factorialReduce(num) {
    let arr = []
    for (let i = 1; i <= num; i++) {
       arr.push(i);
        
    }
    let ans = arr.reduce((a, b) => {
        return a * b;
    });
    return ans
}
console.log(factorialReduce(6))