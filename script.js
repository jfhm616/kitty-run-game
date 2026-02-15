let score = 0;
let gameSpeed = 5;
let gameOver = false;
let obstacles = [];
let clouds = [];
let animationId;
let lastObstacleTime = 0;
let lastCloudTime = 0;

const game = document.getElementById('game');
const kitty = document.getElementById('kitty');
const scoreElement = document.getElementById('score');
const gameOverElement = document.getElementById('game-over');
const finalScoreElement = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

function initGame() {
    const ground = document.createElement('div');
    ground.classList.add('ground');
    game.appendChild(ground);
    
    gameLoop();
    
    document.addEventListener('keydown', handleKeyPress);
    document.addEventListener('click', handleClick);
    restartBtn.addEventListener('click', restartGame);
}

function gameLoop() {
    if (gameOver) return;
    
    score++;
    scoreElement.textContent = score;
    
    updateJump();
    moveObstacles();
    moveClouds();
    
    if (Date.now() - lastObstacleTime > 1500 + Math.random() * 1000) {
        generateObstacle();
        lastObstacleTime = Date.now();
    }
    
    if (Date.now() - lastCloudTime > 3000 + Math.random() * 2000) {
        generateCloud();
        lastCloudTime = Date.now();
    }
    
    checkCollisions();
    
    if (score % 500 === 0) {
        gameSpeed += 0.5;
    }
    
    animationId = requestAnimationFrame(gameLoop);
}

let isJumping = false;
let jumpHeight = 0;
let jumpVelocity = 0;
const gravity = 0.8;
const jumpPower = 15;

function handleKeyPress(e) {
    if ((e.code === 'Space' || e.code === 'ArrowUp') && !isJumping && !gameOver) {
        jump();
    }
}

function handleClick() {
    if (!isJumping && !gameOver) {
        jump();
    }
}

function jump() {
    isJumping = true;
    jumpVelocity = jumpPower;
}

function updateJump() {
    if (isJumping) {
        jumpHeight += jumpVelocity;
        jumpVelocity -= gravity;
        
        if (jumpHeight <= 0) {
            jumpHeight = 0;
            isJumping = false;
            jumpVelocity = 0;
        }
        
        kitty.style.bottom = (10 + jumpHeight) + 'px';
    }
}

function generateObstacle() {
    if (gameOver) return;
    
    const obstacle = document.createElement('div');
    obstacle.classList.add('obstacle');
    obstacle.style.left = '800px';
    game.appendChild(obstacle);
    obstacles.push(obstacle);
}

function generateCloud() {
    if (gameOver) return;
    
    const cloud = document.createElement('div');
    cloud.classList.add('cloud');
    cloud.style.left = '800px';
    cloud.style.top = Math.random() * 100 + 20 + 'px';
    game.appendChild(cloud);
    clouds.push(cloud);
}

function moveObstacles() {
    obstacles.forEach((obstacle, index) => {
        const left = parseFloat(obstacle.style.left) || 800;
        obstacle.style.left = `${left - gameSpeed}px`;
        
        if (left < -30) {
            obstacle.parentNode.removeChild(obstacle);
            obstacles.splice(index, 1);
        }
    });
}

function moveClouds() {
    clouds.forEach((cloud, index) => {
        const left = parseFloat(cloud.style.left) || 800;
        cloud.style.left = `${left - gameSpeed * 0.5}px`;
        
        if (left < -60) {
            cloud.parentNode.removeChild(cloud);
            clouds.splice(index, 1);
        }
    });
}

function checkCollisions() {
    const kittyRect = kitty.getBoundingClientRect();
    
    obstacles.forEach(obstacle => {
        const obstacleRect = obstacle.getBoundingClientRect();
        
        const kittyHitbox = {
            left: kittyRect.left + 10,
            right: kittyRect.right - 10,
            top: kittyRect.top + 10,
            bottom: kittyRect.bottom - 5
        };
        
        const obstacleHitbox = {
            left: obstacleRect.left + 5,
            right: obstacleRect.right - 5,
            top: obstacleRect.top + 5,
            bottom: obstacleRect.bottom
        };
        
        if (
            kittyHitbox.left < obstacleHitbox.right &&
            kittyHitbox.right > obstacleHitbox.left &&
            kittyHitbox.top < obstacleHitbox.bottom &&
            kittyHitbox.bottom > obstacleHitbox.top
        ) {
            endGame();
        }
    });
}

function endGame() {
    gameOver = true;
    cancelAnimationFrame(animationId);
    gameOverElement.style.display = 'block';
    finalScoreElement.textContent = score;
}

function restartGame() {
    score = 0;
    gameSpeed = 5;
    gameOver = false;
    obstacles = [];
    clouds = [];
    lastObstacleTime = 0;
    lastCloudTime = 0;
    isJumping = false;
    jumpHeight = 0;
    jumpVelocity = 0;
    kitty.style.bottom = '10px';
    
    document.querySelectorAll('.obstacle').forEach(obstacle => {
        obstacle.parentNode.removeChild(obstacle);
    });
    
    document.querySelectorAll('.cloud').forEach(cloud => {
        cloud.parentNode.removeChild(cloud);
    });
    
    scoreElement.textContent = score;
    gameOverElement.style.display = 'none';
    
    gameLoop();
}

initGame();
