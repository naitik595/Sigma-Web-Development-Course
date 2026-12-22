function createCard(title, cName, views, monthsOld, duration, thumbnail) {
    // 1. Views ko 'K' ya 'M' mein badalne ka logic
    let viewStr;
    if (views < 1000) {
        viewStr = views;
    } else if (views >= 1000000) {
        viewStr = (views / 1000000).toFixed(1) + "M";
    } else {
        viewStr = Math.floor(views / 1000) + "K";
    }

    // 2. HTML card ka structure taiyaar karna (Template Literal backticks `` ke saath)
    let html = `<div class="card">
        <div class="image">
            <img src="${thumbnail}" alt="Thumbnail">
            <div class="capsule">${duration}</div>
        </div>
        <div class="text">
            <h3>${title}</h3>
            <p>${cName} • ${viewStr} views • ${monthsOld} months ago</p>
        </div>
    </div>`;

    // 3. Card ko .container ke andar sabse neeche jodna
    document.querySelector(".container").innerHTML += html
}

// Function ko 2 baar call karke test karte hain:
createCard(
    "Installing VS Code & How Websites Work | Sigma Web Development Course - Tutorial #1",
    "CodeWithHarry",
    727000,
    2,
    "31:22",
    "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLB6VzxANxt3dHm91HW9lLfDlxvmuA"
);
