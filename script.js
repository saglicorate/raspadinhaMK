const prizes = [
    "10% off na próxima compra",
    "R$10,00 de desconto em compras acima de R$100,00",
    "Compre 2, leve 3 batons",
    "Brinde Surpresa",
    "Sessão VIP de cuidados com a pele gratuita",
    "Agendamento de auto maquiagem personalizada online/presencial"
];

const prizeWeights = {
    "10% off na próxima compra": 7,  // desconto ~7%
    "R$10,00 de desconto em compras acima de R$100,00": 8,  // desconto ~8%
    "Compre 2, leve 3 batons": 5,  // baixa frequência
    "Brinde Surpresa": 10,  // menos brindes
    "Sessão VIP de cuidados com a pele gratuita": 35,  // mais limpeza de pele
    "Agendamento de auto maquiagem personalizada online/presencial": 35  // mais auto maquiagem
};

let canvas, ctx;
let isDrawing = false;
let selectedPrize = "";
let scratchedPixels = 0;
let totalPixels = 0;
let scratchComplete = false;

document.addEventListener('DOMContentLoaded', function() {
    initializeScratchCard();
    selectRandomPrize();
});

function initializeScratchCard() {
    canvas = document.getElementById('scratchCanvas');
    ctx = canvas.getContext('2d');
    
    adjustCanvasSize();

    createScratchLayer();
    
    addEventListeners();
    
    totalPixels = canvas.width * canvas.height;
    enforceRateLimit(); // aplica o limitador ao carregar
}

function adjustCanvasSize() {
    const container = document.querySelector('.scratch-area');
    
    if (window.innerWidth <= 480) {
        canvas.width = 250;
        canvas.height = 160;
    } else if (window.innerWidth <= 768) {
        canvas.width = 280;
        canvas.height = 180;
    } else {
        canvas.width = 300;
        canvas.height = 200;
    }
}

function createScratchLayer() {
    const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 2
    );
    gradient.addColorStop(0, '#FF69B4');
    gradient.addColorStop(0.5, '#FFB6C1');
    gradient.addColorStop(1, '#FF69B4');
    

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px Poppins, Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    ctx.fillText('RASPE AQUI', canvas.width / 2, canvas.height / 2);
    

    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

function selectRandomPrize() {

    const weightedPrizes = [];
    
    prizes.forEach(prize => {
        const weight = prizeWeights[prize];
        for (let i = 0; i < weight; i++) {
            weightedPrizes.push(prize);
        }
    });
    

    const randomIndex = Math.floor(Math.random() * weightedPrizes.length);
    selectedPrize = weightedPrizes[randomIndex];
    

    document.getElementById('prizeText').textContent = selectedPrize;
}

function addEventListeners() {
    canvas.addEventListener('mousedown', startScratch);
    canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('mouseup', stopScratch);
    canvas.addEventListener('mouseleave', stopScratch);
    
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopScratch);
    

    canvas.addEventListener('touchstart', preventDefault);
    canvas.addEventListener('touchmove', preventDefault);
    

    document.getElementById('redeemButton').addEventListener('click', redeemPrize);

    window.addEventListener('resize', handleResize);
}

function preventDefault(e) {
    e.preventDefault();
}

function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    
    if (e.type === 'touchstart') {
        startScratch({ offsetX: x, offsetY: y });
    } else if (e.type === 'touchmove') {
        scratch({ offsetX: x, offsetY: y });
    }
}

function startScratch(e) {
    if (scratchComplete) return;
    if (isRateLimited()) {
        showCooldownOverlay(getRemainingTimeMs());
        return; // bloqueia tentativa durante cooldown
    }
    isDrawing = true;
    
    document.querySelector('.scratch-container').style.animation = 'none';
    
    scratch(e);
}

function scratch(e) {
    if (!isDrawing || scratchComplete) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.offsetX || (e.clientX - rect.left);
    const y = e.offsetY || (e.clientY - rect.top);
    
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, 2 * Math.PI);
    ctx.fill();
    
    checkScratchProgress();
}

function stopScratch() {
    isDrawing = false;
}

function checkScratchProgress() {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    
    let transparentPixels = 0;
    
    for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) {
            transparentPixels++;
        }
    }
    
    const scratchPercentage = (transparentPixels / totalPixels) * 100;
    
    if (scratchPercentage >= 70 && !scratchComplete) {
        completeScratch();
    }
}

function completeScratch() {
    scratchComplete = true;

    // Inicia o cooldown de 1h ao finalizar a raspagem (revelação de prêmio)
    localStorage.setItem('lastScratchTime', Date.now().toString());
    
    const scratchContainer = document.getElementById('scratchContainer');
    scratchContainer.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    scratchContainer.style.opacity = '0';
    scratchContainer.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        scratchContainer.style.display = 'none';
        showResult();
    }, 800);
}

function showResult() {
    const resultSection = document.getElementById('resultSection');
    const prizeDisplay = document.getElementById('prizeDisplay');
    
    prizeDisplay.textContent = selectedPrize;
    
    resultSection.style.display = 'block';
    
    createEnhancedConfetti();
}

function createEnhancedConfetti() {
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        const shapes = ['♥', '✦', '♦', '●'];
        const colors = ['#FF69B4', '#FFB6C1', '#FF1493', '#FFC0CB'];
        
        confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        confetti.style.position = 'fixed';
        confetti.style.fontSize = (Math.random() * 15 + 10) + 'px';
        confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';
        confetti.style.userSelect = 'none';
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { 
                transform: 'translateY(-20px) rotate(0deg)', 
                opacity: 1 
            },
            { 
                transform: `translateY(${window.innerHeight + 20}px) rotate(${Math.random() * 720}deg)`, 
                opacity: 0 
            }
        ], {
            duration: 3000 + Math.random() * 3000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        animation.addEventListener('finish', () => {
            confetti.remove();
        });
    }
}

function redeemPrize() {
    // Codificar o prêmio para URL
    const encodedPrize = encodeURIComponent(selectedPrize);
    
    // Criar mensagem personalizada para WhatsApp com novo formato
    const message = `Raspadinha%20Mary%20Kay%20🎉%0A%0AOlá!%0AAcabei%20de%20ganhar%20${encodedPrize}%0AComo%20posso%20resgatar%20meu%20prêmio?`;
    
    // Número da consultora
    const phoneNumber = '5585997711192';
    
    // Criar URL do WhatsApp
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    
    // Abrir WhatsApp em nova aba
    window.open(whatsappURL, '_blank');
}

function handleResize() {
    if (!scratchComplete) {
        adjustCanvasSize();
        createScratchLayer();
    }
}


function resetScratchCard() {
    scratchComplete = false;
    isDrawing = false;
    scratchedPixels = 0;
    
    const scratchContainer = document.getElementById('scratchContainer');
    scratchContainer.style.display = 'block';
    scratchContainer.style.opacity = '1';
    scratchContainer.style.transform = 'scale(1)';
    scratchContainer.style.animation = 'pulse 2s ease-in-out infinite';
    
    document.getElementById('resultSection').style.display = 'none';
    
    initializeScratchCard();
    selectRandomPrize();
    enforceRateLimit(); // revalida ao resetar
}

// Helpers de limite por dispositivo (1 hora)
const RATE_LIMIT_MS = 60 * 60 * 1000; // 1 hora
let cooldownInterval = null;

function isRateLimited() {
    const last = localStorage.getItem('lastScratchTime');
    if (!last) return false;
    const diff = Date.now() - parseInt(last, 10);
    return diff < RATE_LIMIT_MS;
}

function getRemainingTimeMs() {
    const last = localStorage.getItem('lastScratchTime');
    if (!last) return 0;
    const diff = Date.now() - parseInt(last, 10);
    return Math.max(RATE_LIMIT_MS - diff, 0);
}

function enforceRateLimit() {
    if (isRateLimited()) {
        showCooldownOverlay(getRemainingTimeMs());
        return true;
    } else {
        removeCooldownOverlay();
        return false;
    }
}

function showCooldownOverlay(remainingMs) {
    let overlay = document.getElementById('cooldownOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'cooldownOverlay';
        overlay.style.position = 'absolute';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'rgba(255, 255, 255, 0.85)';
        overlay.style.backdropFilter = 'blur(2px)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.textAlign = 'center';
        overlay.style.zIndex = '100';
        overlay.style.borderRadius = '20px';
        overlay.style.pointerEvents = 'all';
        overlay.style.userSelect = 'none';

        const content = document.createElement('div');
        content.style.color = '#FF69B4';
        content.style.fontFamily = "'Poppins', sans-serif";
        content.style.fontWeight = '600';
        content.style.fontSize = '1rem';

        const title = document.createElement('div');
        title.textContent = 'Aguarde para jogar novamente';
        title.style.marginBottom = '0.5rem';

        const countdown = document.createElement('div');
        countdown.id = 'cooldownCountdown';
        countdown.style.color = '#444';
        countdown.style.fontWeight = '500';
        countdown.style.fontSize = '0.95rem';

        content.appendChild(title);
        content.appendChild(countdown);
        overlay.appendChild(content);

        const scratchAreaEl = document.querySelector('.scratch-area');
        scratchAreaEl.style.position = 'relative';
        scratchAreaEl.appendChild(overlay);
    }
    updateCountdown(remainingMs);
    if (cooldownInterval) clearInterval(cooldownInterval);
    cooldownInterval = setInterval(() => {
        const ms = getRemainingTimeMs();
        if (ms > 0) {
            updateCountdown(ms);
        } else {
            clearInterval(cooldownInterval);
            removeCooldownOverlay();
        }
    }, 1000);
}

function updateCountdown(ms) {
    const el = document.getElementById('cooldownCountdown');
    if (!el) return;
    const { hours, minutes, seconds } = msToHMS(ms);
    const display = hours > 0
        ? `${hours}h ${minutes}m ${seconds}s`
        : `${minutes}min ${seconds}s`;
    el.textContent = `Faltam ${display} para jogar novamente.`;
}

function msToHMS(ms) {
    const totalSeconds = Math.ceil(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { hours, minutes, seconds };
}

function removeCooldownOverlay() {
    const overlay = document.getElementById('cooldownOverlay');
    if (overlay) overlay.remove();
    if (cooldownInterval) {
        clearInterval(cooldownInterval);
        cooldownInterval = null;
    }
}