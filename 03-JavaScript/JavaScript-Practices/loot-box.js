let loot = document.querySelectorAll(".crate");

loot.forEach(e => {
    let rand = Math.ceil(Math.random() * 100);

    if (rand > 90) {
        e.innerText = "👑 LEGENDARY\nDragon Sword"
        e.style.borderColor = "#facc15"
        e.style.backgroundColor = "#422006"
    }
    else if (rand > 70) {
        e.innerText = "🔮 EPIC\nShadow Armor"
        e.style.borderColor = "#a855f7"
        e.style.backgroundColor = "#3b0764"
    }
    else if (rand > 40) {
        e.innerText = "💎 RARE\nPlasma Shield"
        e.style.borderColor = "#3b82f6"
        e.style.backgroundColor = "#172554"
    }
    else{
        e.innerText = "🪵 COMMON\nWooden Stick"
        e.style.borderColor = "#94a3b8"
        e.style.backgroundColor = "#1e293b"
    }
})