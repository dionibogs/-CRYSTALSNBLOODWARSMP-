// SOUND
const clickSound = new Audio("https://www.myinstants.com/media/sounds/minecraft_click.mp3");

function playClick() {
    clickSound.currentTime = 0;
    clickSound.play();
}

// ✅ YOUR FACEBOOK LINK ADDED
function openFacebook() {
    window.open("https://m.me/j/Abb-UAR6aCDOBAxa/?send_source=gc%3Acopy_invite_link_c", "_blank");
}

// COPY IP
function copyIP() {
    navigator.clipboard.writeText("CrystalsNBlood.aternos.me:57598");
    alert("IP Copied!");
}

// SERVER STATUS (WORKING API)
async function fetchServer() {
    const statusEl = document.getElementById("serverStatus");
    const playersEl = document.getElementById("onlinePlayers");
    const dot = document.getElementById("statusDot");

    statusEl.innerHTML = "Checking...";

    try {
        const res = await fetch(
            "https://api.allorigins.win/raw?url=https://api.mcsrvstat.us/2/CrystalsNBlood.aternos.me:57598"
        );

        const data = await res.json();

        if (data.online) {
            statusEl.innerHTML = "🟢 ONLINE";
            dot.innerHTML = "🟢";

            let text = `Players: ${data.players.online}/${data.players.max}`;

            if (data.players.list) {
                text += "<br>" + data.players.list.join(", ");
            }

            playersEl.innerHTML = text;

        } else {
            statusEl.innerHTML = "🟡 CLICK TO START SERVER";
            dot.innerHTML = "🟡";
            playersEl.innerHTML = "Server sleeping (Aternos)";
        }

    } catch (err) {
        statusEl.innerHTML = "⚠️ ERROR";
        dot.innerHTML = "⚠️";
        playersEl.innerHTML = "API blocked / no internet";
        console.log(err);
    }
}

// AUTO REFRESH
setInterval(fetchServer, 10000);
fetchServer();


// PARTICLES
function createParticles() {
    const container = document.getElementById("particles");

    for (let i = 0; i < 25; i++) {
        const p = document.createElement("div");
        p.className = "particle";
        p.style.left = Math.random() * 100 + "vw";
        p.style.animationDuration = (3 + Math.random() * 5) + "s";
        container.appendChild(p);
    }
}
createParticles();


// PLAYER SYSTEM
let players = JSON.parse(localStorage.getItem("players")) || [];

function savePlayers() {
    localStorage.setItem("players", JSON.stringify(players));
}

function loadPlayers() {
    const container = document.getElementById("playerContainer");
    container.innerHTML = "";

    players.forEach((p, i) => {
        const div = document.createElement("div");
        div.innerHTML = `
            <img src="https://mc-heads.net/avatar/${p.name}" width="30">
            ${p.name} (${p.rank})
            <button onclick="deletePlayer(${i})">X</button>
        `;
        container.appendChild(div);
    });
}

function deletePlayer(i) {
    players.splice(i, 1);
    savePlayers();
    loadPlayers();
}

function addPlayer() {
    const name = document.getElementById("nameInput").value;
    const rank = document.getElementById("rankInput").value;

    if (!name) return alert("Enter name");

    players.push({ name, rank });
    savePlayers();
    loadPlayers();

    document.getElementById("nameInput").value = "";
}

loadPlayers();