const prices = [100, 250, 400, 50];
const withGST = prices.map((prices) => prices + (prices * 18) / 100)
console.log(withGST)


const users = ["naitik", "rohan", "amit"];
const names = users.map((users) => ("Mr." + users))
console.log(names)


const marks = [ 25, 45, 80, 19, 33, 60 ];
const realMarks = marks.filter((marks) => marks >= 33)
console.log(realMarks)

const runs = [ 45, 12, 88, 30, 5 ];
const total = runs.reduce((acc, curr) => acc + curr, 0)
console.log(total)

const items = [
  { name: "Phone", inStock: true },
  { name: "Laptop", inStock: false },
  { name: "Watch", inStock: true }
];
const availableItems = items.filter((item) => item.inStock === true);
console.log(availableItems);


const products = [
  { name: "Keyboard", price: 1500, category: "Electronics" },
  { name: "Shirt", price: 800, category: "Clothing" },
  { name: "Mouse", price: 600, category: "Electronics" },
  { name: "Shoes", price: 2500, category: "Clothing" }
];
const electronics = products.filter((products) => products.category === "Electronics")
console.log(electronics);

const productNames = products.map((products) => products.name)
console.log(productNames);

const totalPrice = products.reduce((acc, product) => acc + product.price, 0)
console.log(totalPrice);