function addProduct(itemName, category, price, inStock) {
    let stock;
    if (inStock === true) {
        stock = "✅ In Stock";
    } else {
        stock = "❌ Out of Stock";
    }

    let html = `<div class="product-card">
        <div class="badge">${category}</div>
        <h3>${itemName}</h3>
        <p class="price">₹${price}</p>
        <p>${stock}</p>
    </div>`;

    document.querySelector(".store-grid").innerHTML += html;
}
addProduct("Logitech G502 Mouse", "Gaming Mouse", 4500, true)
