let setupEl = document.querySelector("#setup");
let punchlineEl = document.querySelector("#punchline");
let jokeBtn = document.querySelector("#jokeBtn");

async function getJoke() {
    let a = await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode");
    let data = await a.json();

    if (data.type === "single") {
        setupEl.innerText = data.joke;
        punchlineEl.innerText = "";
    } else {
        setupEl.innerText = data.setup;
        punchlineEl.innerText = data.delivery;
    }

}
jokeBtn.addEventListener("click", getJoke);
