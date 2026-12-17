let hack = document.querySelectorAll(".node");

hack.forEach(e =>{
    let serverName = e.innerText;
    let hackscore = Math.ceil(Math.random() * 100);

    if (hackscore > 65) {
        e.innerText = `${serverName}\n🔓 HACKED`;
        e.style.borderColor = "#22c55e"
        e.style.backgroundColor = "#052e16"
        e.style.color = "#4ade80"
    }
    else if (hackscore > 30) {
        e.innerText = `${serverName}\n🛡️ BLOCKED`;
        e.style.borderColor = "#eab308" 
        e.style.backgroundColor = "#422006"
        e.style.color = "#facc15"
    }
    else{
        e.innerText = `${serverName}\n🚨 TRACED!`;
        e.style.borderColor =  "#ef4444" 
        e.style.backgroundColor =  "#450a0a"
        e.style.color =     "#f87171"
    }
})