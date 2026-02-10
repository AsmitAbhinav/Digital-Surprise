const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const celebration = document.getElementById('celebration');

const noButtonTexts = [
    'Really?',
    'Are you sure?',
    'Try again',
    'Hahaha...Nice try',
    'It\'s not happening.',
    'Last chance?',
    'Think about it',
    'Pretty please?',
    'I\'m waiting...',
    'Don\'t break my heart'
];

let textIndex = 0;
let clickCount = 0;
let originalParent = null;
let placeholder = null;
let movedFromOriginal = false;
let originRect = null;
let mouseMoveHandler = null;

/*
// Function to move No button to random position
function moveNoButton() {
    // Calculate random position within entire viewport bounds
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.zIndex = '999';
    
    // Change button text
    noBtn.textContent = noButtonTexts[textIndex % noButtonTexts.length];
    textIndex++;
    
    // Add some animation
    noBtn.style.transform = `scale(${0.8 + Math.random() * 0.4})`;
    
    clickCount++;
    
    // After several clicks, make it harder
    if (clickCount > 5) {
        noBtn.style.transition = 'all 0.1s ease';
    }
}
*/

function moveNoButton() {
    const padding = 16;
    noBtn.style.position = 'fixed';
    noBtn.style.transformOrigin = 'center';
    const scale = 0.8 + Math.random() * 0.4;
    noBtn.style.transform = `scale(${scale})`;
    noBtn.offsetHeight;
    const rect = noBtn.getBoundingClientRect();
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const base = originRect || rect;
    const distLeftAvail = Math.max(0, base.left - padding);
    const distRightAvail = Math.max(0, viewportW - base.right - padding);
    const distTopAvail = Math.max(0, base.top - padding);
    const distBottomAvail = Math.max(0, viewportH - base.bottom - padding);
    const minLeft = Math.max(padding, base.left - 0.7 * distLeftAvail);
    const maxLeft = Math.min(viewportW - rect.width - padding, base.left + 0.7 * distRightAvail);
    const minTop = Math.max(padding, base.top - 0.7 * distTopAvail);
    const maxTop = Math.min(viewportH - rect.height - padding, base.top + 0.7 * distBottomAvail);
    const rangeX = Math.max(0, maxLeft - minLeft);
    const rangeY = Math.max(0, maxTop - minTop);
    let left = minLeft + Math.random() * rangeX;
    let top = minTop + Math.random() * rangeY;
    noBtn.style.left = `${left}px`;
    noBtn.style.top = `${top}px`;
    noBtn.style.zIndex = '999';
    noBtn.textContent = noButtonTexts[textIndex % noButtonTexts.length];
    textIndex++;
    clickCount++;
    noBtn.style.transition = 'left 0.6s ease-in-out, top 0.6s ease-in-out, transform 0.2s ease';
    const newRect = noBtn.getBoundingClientRect();
    if (newRect.left < padding) {
        noBtn.style.left = `${padding}px`;
    }
    if (newRect.top < padding) {
        noBtn.style.top = `${padding}px`;
    }
    if (newRect.right > window.innerWidth - padding) {
        noBtn.style.left = `${Math.max(padding, window.innerWidth - newRect.width - padding)}px`;
    }
    if (newRect.bottom > window.innerHeight - padding) {
        noBtn.style.top = `${Math.max(padding, window.innerHeight - newRect.height - padding)}px`;
    }
}

function restoreNoButton() {
    noBtn.style.position = '';
    noBtn.style.left = '';
    noBtn.style.top = '';
    noBtn.style.transform = '';
    noBtn.style.transition = '';
    noBtn.style.zIndex = '';
    movedFromOriginal = false;
    originRect = null;
    if (mouseMoveHandler) {
        document.removeEventListener('mousemove', mouseMoveHandler);
        mouseMoveHandler = null;
    }
    if (placeholder) {
        placeholder.remove();
        placeholder = null;
    }
}

function pointInRect(x, y, r) {
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

function handleNoMouseEnter(e) {
    if (!movedFromOriginal) {
        const rect = noBtn.getBoundingClientRect();
        originRect = rect;
        placeholder = document.createElement('div');
        placeholder.style.width = `${rect.width}px`;
        placeholder.style.height = `${rect.height}px`;
        placeholder.style.display = 'inline-block';
        placeholder.style.opacity = '0';
        placeholder.style.pointerEvents = 'none';
        originalParent = noBtn.parentElement;
        originalParent.insertBefore(placeholder, noBtn);
        const wasInside = pointInRect(e.clientX, e.clientY, rect);
        mouseMoveHandler = function(ev) {
            const pr = placeholder.getBoundingClientRect();
            const inside = pointInRect(ev.clientX, ev.clientY, pr);
            if (!inside && wasInside) {
                restoreNoButton();
            }
        };
        document.addEventListener('mousemove', mouseMoveHandler, { passive: true });
        movedFromOriginal = true;
    }
    moveNoButton();
}

// No button event listeners
noBtn.addEventListener('mouseenter', handleNoMouseEnter);
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Yes button celebration
yesBtn.addEventListener('click', () => {
    celebration.classList.remove('hidden');
    createFireworks();
    createFloatingHearts();
    createPartyPoppers();
    startLoveRain();   // 💕 ADD THIS

    document.querySelector('.container').style.display = 'none';
});

function createFireworks() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6ab04c'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            
            // Random position
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            
            firework.style.left = `${x}px`;
            firework.style.top = `${y}px`;
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Random explosion direction
            const angle = Math.random() * Math.PI * 2;
            const distance = 50 + Math.random() * 100;
            const finalX = Math.cos(angle) * distance;
            const finalY = Math.sin(angle) * distance;
            
            firework.style.setProperty('--x', `${finalX}px`);
            firework.style.setProperty('--y', `${finalY}px`);
            
            celebration.appendChild(firework);
            
            // Remove after animation
            setTimeout(() => {
                firework.remove();
            }, 1000);
        }, i * 100);
    }
}

function createFloatingHearts() {
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            
            // Random starting position
            heart.style.left = `${Math.random() * window.innerWidth}px`;
            heart.style.animationDelay = `${Math.random() * 2}s`;
            heart.style.fontSize = `${1 + Math.random() * 2}rem`;
            
            celebration.appendChild(heart);
            
            // Remove after animation
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 200);
    }
}

function createPartyPoppers() {
    const popColors = ['#ff6b6b', '#ffd93d', '#6bcB77', '#4d96ff', '#f78da7', '#f4a261', '#e76f51'];
    for (let i = 0; i < 14; i++) {
        setTimeout(() => {
            const popper = document.createElement('div');
            popper.className = 'popper';
            popper.textContent = '🎉';
            popper.style.left = `${Math.random() * window.innerWidth}px`;
            popper.style.top = `${window.innerHeight * (0.25 + Math.random() * 0.3)}px`;
            celebration.appendChild(popper);
            setTimeout(() => popper.remove(), 1000);
        }, i * 60);
    }
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const conf = document.createElement('div');
            conf.className = 'confetti';
            conf.style.left = `${Math.random() * window.innerWidth}px`;
            conf.style.top = `${Math.random() * (window.innerHeight * 0.3)}px`;
            conf.style.backgroundColor = popColors[Math.floor(Math.random() * popColors.length)];
            conf.style.setProperty('--rot', `${Math.floor(Math.random() * 360)}deg`);
            conf.style.setProperty('--dur', `${2.2 + Math.random() * 1.4}s`);
            celebration.appendChild(conf);
            setTimeout(() => conf.remove(), 3500);
        }, i * 15);
    }
}

// Add some initial floating hearts to the main page
function startLoveRain() {
    const emojis = ['❤️', '💕', '💖', '💗', '💓', '💘', '💞'];

    setInterval(() => {
        const love = document.createElement('div');
        love.className = 'love-fall';
        love.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        love.style.left = Math.random() * window.innerWidth + 'px';
        love.style.fontSize = (1.2 + Math.random() * 1.8) + 'rem';

        const duration = 4 + Math.random() * 3;
        love.style.animationDuration = duration + 's';

        document.body.appendChild(love);

        setTimeout(() => {
            love.remove();
        }, duration * 1000);
    }, 300);
}
