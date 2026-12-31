let username = document.querySelector("#username")
let searchBtn = document.querySelector("#searchBtn")
let message = document.querySelector("#message")
let profile = document.querySelector("#profile")
let avatar = document.querySelector("#avatar")
let name = document.querySelector("#name")
let link = document.querySelector("#link")
let bio = document.querySelector("#bio")
let stats = document.querySelector("#stats")
let repoList = document.querySelector("#repos");


async function getProfile() {
    let userText = username.value.trim()
    if (userText === "") {
        message.innerText = "Please enter a username!";
        return;
    }
    profile.classList.add("hidden");
    message.innerText = "Loading...";
    let response = await fetch(`https://api.github.com/users/${userText}`)
    if (response.status === 404) {
        message.innerText = "User not found!";
        repoList.innerText = ""
        return;
    }
    let data = await response.json();

    message.innerText = ""
    avatar.src = data.avatar_url;
    name.innerText = data.name || data.login;
    link.href = data.html_url;
    bio.innerText = data.bio || "No bio available.";
    stats.innerText = `Followers: ${data.followers} | Following: ${data.following} | Repos: ${data.public_repos}`;
    await getRepos(userText);
    profile.classList.remove("hidden");

}
searchBtn.addEventListener("click", getProfile);

username.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getProfile();
    }
})

async function getRepos(username) {
    repoList.innerText = "";

    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=5`)
    const repos = await response.json();

    for (const repo of repos) {
        let li = document.createElement("li")
        let a = document.createElement("a")
        a.href = repo.html_url
        a.target = "_blank"
        a.innerText = repo.name
        li.append(a)
        repoList.append(li)
    }
}
