// Game Data
const gameData = {
    'honor-of-kings': {
        name: 'Honor of Kings',
        icon: '👑',
        heroes: [
            { id: 1, name: 'Lu Bu', icon: '⚔️', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 2, name: 'Diaochan', icon: '💃', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 3, name: 'Cao Cao', icon: '👨‍🎖️', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 4, name: 'Guan Yu', icon: '🗡️', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 5, name: 'Zhuge Liang', icon: '🧙‍♂️', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 6, name: 'Sun Quan', icon: '👑', skins: ['Default', 'Epic', 'Legendary'] }
        ],
        colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA502', '#95E1D3']
    },
    'arena-of-valor': {
        name: 'Vương Giả Vinh Diệu',
        icon: '⚔️',
        heroes: [
            { id: 1, name: 'Butterfly', icon: '🦋', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 2, name: 'Zill', icon: '🌀', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 3, name: 'Murad', icon: '⚡', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 4, name: 'Tulen', icon: '🔮', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 5, name: 'Raz', icon: '🔥', skins: ['Default', 'Epic', 'Legendary'] },
            { id: 6, name: 'Thane', icon: '💪', skins: ['Default', 'Epic', 'Legendary'] }
        ],
        colors: ['#FF1493', '#00CED1', '#FFD700', '#FF4500', '#00FF7F']
    }
};

// State
let currentGame = 'honor-of-kings';
let currentHero = null;
let currentTemplate = 'match-intro';
let currentTitle = 'My Awesome Play';
let currentDescription = 'Press to play!';
let bgColor = '#1a1a2e';
let fontSize = 40;

// DOM Elements
const gameButtons = document.querySelectorAll('.game-btn');
const templateSelect = document.getElementById('template-select');
const heroSelect = document.getElementById('hero-select');
const skinSelect = document.getElementById('skin-select');
const titleInput = document.getElementById('title-input');
const descriptionInput = document.getElementById('description-input');
const bgColorInput = document.getElementById('bg-color');
const fontSizeInput = document.getElementById('font-size');
const fontSizeDisplay = document.getElementById('font-size-display');
const previewBtn = document.getElementById('preview-btn');
const downloadBtn = document.getElementById('download-btn');
const shareBtn = document.getElementById('share-btn');
const galleryGrid = document.getElementById('gallery-grid');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Initialize
function init() {
    updateHeroSelection();
    loadGallery();
    setupEventListeners();
    drawCanvas();
}

// Event Listeners
function setupEventListeners() {
    gameButtons.forEach(btn => {
        btn.addEventListener('click', selectGame);
    });

    templateSelect.addEventListener('change', (e) => {
        currentTemplate = e.target.value;
        drawCanvas();
    });

    heroSelect.addEventListener('change', (e) => {
        currentHero = gameData[currentGame].heroes.find(h => h.id == e.target.value);
        drawCanvas();
    });

    skinSelect.addEventListener('change', drawCanvas);

    titleInput.addEventListener('input', (e) => {
        currentTitle = e.target.value;
    });

    descriptionInput.addEventListener('input', (e) => {
        currentDescription = e.target.value;
    });

    bgColorInput.addEventListener('change', (e) => {
        bgColor = e.target.value;
        drawCanvas();
    });

    fontSizeInput.addEventListener('input', (e) => {
        fontSize = e.target.value;
        fontSizeDisplay.textContent = fontSize + 'px';
    });

    previewBtn.addEventListener('click', drawCanvas);
    downloadBtn.addEventListener('click', downloadImage);
    shareBtn.addEventListener('click', shareImage);
}

// Select Game
function selectGame(e) {
    gameButtons.forEach(btn => btn.classList.remove('active'));
    e.target.closest('.game-btn').classList.add('active');
    currentGame = e.target.closest('.game-btn').dataset.game;
    updateHeroSelection();
    loadGallery();
    drawCanvas();
}

// Update Hero Selection
function updateHeroSelection() {
    const heroes = gameData[currentGame].heroes;
    heroSelect.innerHTML = '<option value="">Chọn tướng...</option>';
    heroes.forEach(hero => {
        const option = document.createElement('option');
        option.value = hero.id;
        option.textContent = hero.name;
        heroSelect.appendChild(option);
    });
    currentHero = null;
}

// Load Gallery
function loadGallery() {
    const heroes = gameData[currentGame].heroes;
    galleryGrid.innerHTML = '';
    heroes.forEach(hero => {
        const card = document.createElement('div');
        card.className = 'hero-card';
        card.innerHTML = `
            <div class="hero-icon">${hero.icon}</div>
            <div class="hero-name">${hero.name}</div>
        `;
        card.addEventListener('click', () => {
            heroSelect.value = hero.id;
            currentHero = hero;
            drawCanvas();
        });
        galleryGrid.appendChild(card);
    });
}

// Draw Canvas
function drawCanvas() {
    // Clear canvas
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw border
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    // Draw template based on selection
    if (currentTemplate === 'match-intro') {
        drawMatchIntro();
    } else if (currentTemplate === 'profile-frame') {
        drawProfileFrame();
    } else if (currentTemplate === 'team-frame') {
        drawTeamFrame();
    } else if (currentTemplate === 'double-frame') {
        drawDoubleFrame();
    }
}

// Draw Match Intro Template
function drawMatchIntro() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Draw game logo area
    ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
    ctx.fillRect(50, 50, canvas.width - 100, 80);

    // Draw hero icon area
    if (currentHero) {
        ctx.fillStyle = '#667eea';
        ctx.font = 'bold 80px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(currentHero.icon, centerX, centerY - 50);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 40px Arial';
        ctx.fillText(currentHero.name, centerX, centerY + 50);
    }

    // Draw title
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText(currentTitle, centerX, centerY + 120);

    // Draw description
    ctx.fillStyle = '#ddd';
    ctx.font = `${Math.floor(fontSize * 0.6)}px Arial`;
    ctx.fillText(currentDescription, centerX, centerY + 170);

    // Draw bottom decorations
    ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
    ctx.fillRect(50, canvas.height - 130, canvas.width - 100, 80);
}

// Draw Profile Frame Template
function drawProfileFrame() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Draw circular profile area
    ctx.fillStyle = 'rgba(102, 126, 234, 0.2)';
    ctx.beginPath();
    ctx.arc(centerX, centerY - 80, 100, 0, Math.PI * 2);
    ctx.fill();

    // Draw hero in circle
    if (currentHero) {
        ctx.fillStyle = '#667eea';
        ctx.font = 'bold 120px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(currentHero.icon, centerX, centerY - 80);
    }

    // Draw name
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 40px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(currentTitle, centerX, centerY + 80);

    // Draw description
    ctx.fillStyle = '#ddd';
    ctx.font = '20px Arial';
    ctx.fillText(currentDescription, centerX, centerY + 130);
}

// Draw Team Frame Template
function drawTeamFrame() {
    ctx.fillStyle = '#667eea';
    ctx.font = 'bold 50px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('TEAM: ' + currentTitle, canvas.width / 2, 100);

    // Draw team members slots
    for (let i = 0; i < 5; i++) {
        const x = 100 + i * 140;
        ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
        ctx.fillRect(x, 150, 120, 120);

        if (i === 0 && currentHero) {
            ctx.fillStyle = '#667eea';
            ctx.font = 'bold 60px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(currentHero.icon, x + 60, 210);
        }
    }
}

// Draw Double Frame Template
function drawDoubleFrame() {
    const centerY = canvas.height / 2;

    // Draw left frame
    ctx.fillStyle = 'rgba(102, 126, 234, 0.2)';
    ctx.fillRect(50, 100, 300, 400);

    // Draw right frame
    ctx.fillStyle = 'rgba(255, 165, 0, 0.2)';
    ctx.fillRect(canvas.width - 350, 100, 300, 400);

    // Draw center VS
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 60px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('VS', canvas.width / 2, centerY);

    // Draw hero icons
    if (currentHero) {
        ctx.fillStyle = '#667eea';
        ctx.font = 'bold 100px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(currentHero.icon, 200, 250);

        ctx.fillStyle = '#FF6B6B';
        ctx.fillText('?', canvas.width - 200, 250);
    }
}

// Download Image
function downloadImage() {
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `${currentGame}-${Date.now()}.png`;
    link.click();
}

// Share Image
function shareImage() {
    const imageData = canvas.toDataURL('image/png');
    const message = `Tôi vừa tạo một ảnh game tuyệt vời! 🎮 ${currentTitle}`;
    
    if (navigator.share) {
        navigator.share({
            title: '1st Imperial - Game Image',
            text: message,
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        alert(`Chia sẻ: ${message}\n\nHãy sao chép đường link và chia sẻ lên mạng xã hội!`);
    }
}

// Initialize app
init();