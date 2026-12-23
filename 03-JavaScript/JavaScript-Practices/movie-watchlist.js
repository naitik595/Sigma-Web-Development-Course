function addMovie(title, genre, rating, isTopPick) {
    let card = document.createElement("div")
    card.classList.add("movie-card")

    if (rating >= 8.5) {
        card.style.borderLeftColor = "#22c55e"
    }
    else{
        card.style.borderLeftColor = "#eab308"
    }

    card.innerHTML = `<div class="movie-info">
                        <h3>${title}</h3>
                        <p>${genre}</p>
                        </div>
                        <div class="rating-box">⭐ ${rating}</div>`;
    
    let list = document.querySelector(".movie-list");

    if (isTopPick === true) {
        list.prepend(card)
    }
    else{
        list.append(card)
    }
    
}
addMovie("Inception", "Sci-Fi / Thriller", 8.8, false);
addMovie("Bleach: TYBW", "Action / Anime", 9.1, true);
addMovie("Fast X", "Action", 5.8, false);
