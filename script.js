const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// jogador
let player = {
    x: 250,
    y: 250,
    size: 20,
    speed: 4
};

// teclado
let keys = {};

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

function update() {
    if (keys["w"] || keys["ArrowUp"]) player.y -= player.speed;
    if (keys["s"] || keys["ArrowDown"]) player.y += player.speed;
    if (keys["a"] || keys["ArrowLeft"]) player.x -= player.speed;
    if (keys["d"] || keys["ArrowRight"]) player.x += player.speed;
}

function draw() {
    ctx.clearRect(0, 0, 500, 500);

    // jogador (personagem)
    ctx.fillStyle = "red";
    ctx.fillRect(player.x, player.y, player.size, player.size);
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();