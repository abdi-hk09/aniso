// Floating hearts animation
function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        animation-duration: ${Math.random() * 3 + 2}s;
        font-size: ${Math.random() * 20 + 20}px;
        pointer-events: none;
        z-index: 10;
    `;
    heart.style.animation = 'float 5s linear forwards';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 300);

// Add float animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% { transform: translateY(100vh) rotate(0deg); opacity: 1; }
        100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);