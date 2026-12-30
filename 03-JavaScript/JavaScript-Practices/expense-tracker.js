let amounts = [];

const objects = {
    itemName: document.querySelector("#itemName"),
    itemAmount: document.querySelector("#itemAmount"),
    addBtn: document.querySelector("#addBtn"),
    totalAmount: document.querySelector("#totalAmount"),
    expenseList: document.querySelector("#expenseList"),
}

objects.addBtn.addEventListener("click", () => {
    let name = objects.itemName.value;
    let amount = Number(objects.itemAmount.value);

    if (name === "" || amount <= 0) {
        alert("Write the correct name and amount!"); return;
    }

    amounts.push(amount);
    let total = amounts.reduce((sum, curr) => sum + curr, 0);
    objects.totalAmount.innerText = `₹${total}`;

    let item = document.createElement("div")
    item.classList.add("expense-item")
    item.innerText = `${name} - ₹${amount}`
    objects.expenseList.append(item)

    objects.itemName.value = "";
    objects.itemAmount.value = "";
})