const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

function drawBackground() {
    ctx.fillStyle = "#4DAA57";
    ctx.fillRect(0, 700, 600, 200);

    ctx.fillStyle = "#B5DDA4";
    ctx.fillRect(0, 500, 700, 200);

    ctx.fillStyle = "#F9ECCC";
    ctx.fillRect(0, 450, 600, 50);

    ctx.fillStyle = "#754668";
    ctx.fillRect(0, 250, 600, 200);
}


function gameLoop() {
    ctx.clearRect(0,0, canvas.width, canvas.height);

    drawBackground();
    requestAnimationFrame(gameLoop);
    
}

gameLoop();