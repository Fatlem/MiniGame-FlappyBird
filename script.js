// Ambil elemen DOM
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const gameOverElement = document.getElementById('gameOver');
const gameMessageElement = document.getElementById('gameMessage');
const startBtn = document.getElementById('startBtn');

// Pengaturan game
const GRAVITY = 0.5;
const JUMP_STRENGTH = -10;
const PIPE_SPEED = 3;
const PIPE_GAP = 180;
const PIPE_WIDTH = 60;

// Variabel game
let bird = {
    x: 80,
    y: canvas.height / 2,
    velocity: 0,
    radius: 15
};

let pipes = [];
let score = 0;
let highScore = localStorage.getItem('flappyHighScore') || 0;
let gameRunning = false;
let gameStarted = false;
let frameCount = 0;
let gameLoop = null;

// Inisialisasi high score
highScoreElement.textContent = highScore;

/**
 * Fungsi utama game loop
 */
function update() {
    if (!gameRunning) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Gambar background
    drawBackground();
    
    // Update dan gambar burung
    if (gameStarted) {
        bird.velocity += GRAVITY;
        bird.y += bird.velocity;
    }
    drawBird();
    
    // Update dan gambar pipa
    if (gameStarted) {
        frameCount++;
        
        // Tambah pipa baru setiap interval
        if (frameCount % 90 === 0) {
            addPipe();
        }
        
        // Update pipa
        for (let i = pipes.length - 1; i >= 0; i--) {
            pipes[i].x -= PIPE_SPEED;
            
            // Hapus pipa yang sudah keluar layar
            if (pipes[i].x + PIPE_WIDTH < 0) {
                pipes.splice(i, 1);
                continue;
            }
            
            // Cek scoring
            if (!pipes[i].scored && pipes[i].x + PIPE_WIDTH < bird.x) {
                score++;
                scoreElement.textContent = score;
                pipes[i].scored = true;
                
                // Update high score
                if (score > highScore) {
                    highScore = score;
                    highScoreElement.textContent = highScore;
                    localStorage.setItem('flappyHighScore', highScore);
                }
            }
            
            drawPipe(pipes[i]);
        }
        
        // Cek collision
        if (checkCollision()) {
            gameOver();
            return;
        }
    }
    
    gameLoop = requestAnimationFrame(update);
}

/**
 * Gambar background
 */
function drawBackground() {
    // Sky
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#E0F6FF');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Ground
    ctx.fillStyle = '#DEB887';
    ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
    
    // Grass
    ctx.fillStyle = '#90EE90';
    ctx.fillRect(0, canvas.height - 50, canvas.width, 10);
}

/**
 * Gambar burung
 */
function drawBird() {
    // Body
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(bird.x, bird.y, bird.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(bird.x + 5, bird.y - 3, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Beak
    ctx.fillStyle = '#FF8C00';
    ctx.beginPath();
    ctx.moveTo(bird.x + bird.radius, bird.y);
    ctx.lineTo(bird.x + bird.radius + 10, bird.y - 3);
    ctx.lineTo(bird.x + bird.radius + 10, bird.y + 3);
    ctx.closePath();
    ctx.fill();
    
    // Wing
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.ellipse(bird.x - 5, bird.y + 5, 8, 5, Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();
}

/**
 * Tambah pipa baru
 */
function addPipe() {
    const minHeight = 50;
    const maxHeight = canvas.height - PIPE_GAP - 100;
    const topHeight = Math.random() * (maxHeight - minHeight) + minHeight;
    
    pipes.push({
        x: canvas.width,
        topHeight: topHeight,
        bottomY: topHeight + PIPE_GAP,
        scored: false
    });
}

/**
 * Gambar pipa
 */
function drawPipe(pipe) {
    // Pipa atas
    ctx.fillStyle = '#228B22';
    ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
    ctx.strokeStyle = '#006400';
    ctx.lineWidth = 3;
    ctx.strokeRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
    
    // Cap pipa atas
    ctx.fillStyle = '#32CD32';
    ctx.fillRect(pipe.x - 5, pipe.topHeight - 20, PIPE_WIDTH + 10, 20);
    ctx.strokeRect(pipe.x - 5, pipe.topHeight - 20, PIPE_WIDTH + 10, 20);
    
    // Pipa bawah
    const bottomHeight = canvas.height - pipe.bottomY - 50;
    ctx.fillStyle = '#228B22';
    ctx.fillRect(pipe.x, pipe.bottomY, PIPE_WIDTH, bottomHeight);
    ctx.strokeRect(pipe.x, pipe.bottomY, PIPE_WIDTH, bottomHeight);
    
    // Cap pipa bawah
    ctx.fillStyle = '#32CD32';
    ctx.fillRect(pipe.x - 5, pipe.bottomY, PIPE_WIDTH + 10, 20);
    ctx.strokeRect(pipe.x - 5, pipe.bottomY, PIPE_WIDTH + 10, 20);
}

/**
 * Cek collision
 */
function checkCollision() {
    // Cek dengan tanah
    if (bird.y + bird.radius >= canvas.height - 50) {
        return true;
    }
    
    // Cek dengan langit
    if (bird.y - bird.radius <= 0) {
        return true;
    }
    
    // Cek dengan pipa
    for (let pipe of pipes) {
        // Cek apakah burung berada di area x pipa
        if (bird.x + bird.radius > pipe.x && bird.x - bird.radius < pipe.x + PIPE_WIDTH) {
            // Cek collision dengan pipa atas atau bawah
            if (bird.y - bird.radius < pipe.topHeight || bird.y + bird.radius > pipe.bottomY) {
                return true;
            }
        }
    }
    
    return false;
}

/**
 * Burung melompat
 */
function jump() {
    if (!gameRunning) return;
    
    // Mulai game jika belum dimulai
    if (!gameStarted) {
        gameStarted = true;
        gameMessageElement.classList.add('hidden');
        startBtn.textContent = 'Mulai Ulang';
    }
    
    bird.velocity = JUMP_STRENGTH;
}

/**
 * Game over
 */
function gameOver() {
    gameRunning = false;
    gameStarted = false;
    gameOverElement.style.display = 'block';
    gameMessageElement.classList.remove('hidden');
    gameMessageElement.querySelector('.desktop-message').textContent = 'Klik "Mulai Ulang" untuk bermain lagi! 🎮';
    gameMessageElement.querySelector('.mobile-message').textContent = 'Tap "Mulai Ulang" untuk bermain lagi! 🎮';
    startBtn.textContent = 'Mulai Ulang';
}

/**
 * Mulai/Restart game
 */
function startGame() {
    // Reset variabel
    bird.y = canvas.height / 2;
    bird.velocity = 0;
    pipes = [];
    score = 0;
    scoreElement.textContent = score;
    frameCount = 0;
    gameRunning = true;
    gameStarted = false;
    
    // Reset UI
    gameOverElement.style.display = 'none';
    gameMessageElement.classList.remove('hidden');
    gameMessageElement.querySelector('.desktop-message').textContent = 'Tekan SPASI atau Klik untuk terbang! 🚀';
    gameMessageElement.querySelector('.mobile-message').textContent = 'Tap layar untuk terbang! 👆';
    startBtn.textContent = 'Mulai Game';
    
    // Clear previous loop
    if (gameLoop) {
        cancelAnimationFrame(gameLoop);
    }
    
    // Mulai game loop
    update();
}

/**
 * Event listeners
 */

// Keyboard - Space bar
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        jump();
    }
});

// Mouse click pada canvas
canvas.addEventListener('click', jump);

// Touch untuk mobile
canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    jump();
});

// Inisialisasi - gambar initial state
window.addEventListener('DOMContentLoaded', () => {
    drawBackground();
    drawBird();
});