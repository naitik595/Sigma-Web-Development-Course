let taskInput = document.querySelector("#taskInput");
let addBtn = document.querySelector("#addBtn");
let taskList = document.querySelector(".task-list");

addBtn.addEventListener("click", () =>{
    let text = taskInput.value;

    if (text === "") {
        alert("Write something first!")
        return
    }

    let item = document.createElement("div")
    item.classList.add("task-item")
    item.innerText = text;
    taskList.append(item);

    taskInput.value = "";
});