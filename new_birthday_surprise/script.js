// Function to generate balloons
function createBalloons() {
    const container = document.querySelector('.balloons-container');
    if (!container) return;

    for (let i = 0; i < 10; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.style.left = ${Math.random() * 100}vw;
        balloon.style.animationDuration = ${Math.random() * 5 + 8}s;
        balloon.style.backgroundColor = getRandomColor();
        container.appendChild(balloon);
    }
}

// Function to get a random color for the balloons
function getRandomColor() {
    const colors = ['#ff69b4', '#ffd700', '#8a2be2', '#00bfff', '#ff4500'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Create balloons when the main page (page 1) loads
document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('page1')) {
        createBalloons();
    }
});