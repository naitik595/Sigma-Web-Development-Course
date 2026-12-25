let textInput = document.querySelector("#textInput")
let counterText = document.querySelector("#counterText")
let clearBtn = document.querySelector("#clearBtn")


textInput.addEventListener("input", () => {
    let count = textInput.value.length;
    counterText.innerText = `${count} / 100 characters`;

    if (count > 100) {
        counterText.style.color = "#ef4444"
        textInput.style.borderColor = "#ef4444"
    }
    else if (count >= 80) {
        counterText.style.color = "#eab308"
        textInput.style.borderColor = "#eab308"
    }
    else{
        counterText.style.color = "#4ade80"
        textInput.style.borderColor = "#4ade80"
    }
});

clearBtn.addEventListener("click", () => {
        textInput.value = ""
        counterText.innerText = "0 / 100 characters";
        counterText.style.color = "#4ade80";
        textInput.style.borderColor = "#4b5563";
    })