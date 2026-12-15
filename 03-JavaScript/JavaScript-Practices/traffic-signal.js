// Method 1: Direct Index Method (My Solution)
let lights = document.querySelectorAll(".light");
   

lights[0].style.backgroundColor = "red"
lights[0].innerText = "STOP"

lights[1].style.backgroundColor = "yellow"
lights[1].innerText = "READY"

lights[2].style.backgroundColor = "green"
lights[2].innerText = "GO"


// Method 2: Using forEach with index
// let lights = document.querySelectorAll(".light");

// lights.forEach((e, index) => {
//     if (index === 0) {
//         e.style.backgroundColor = "red";
//         e.innerText = "STOP";
//     } 
//     else if (index === 1) {
//         e.style.backgroundColor = "yellow";
//         e.style.color = "black";
//         e.innerText = "READY";
//     } 
//     else {
//         e.style.backgroundColor = "green";
//         e.innerText = "GO";
//     }
// });
