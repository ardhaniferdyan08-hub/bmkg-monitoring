setInterval(() => {
    const now = new Date();
    const utcDateTime = now.toISOString().replace('T',' ').substring(0, 19);
    const clockElement = document.getElementById('clock');
    if (clockElement) {
        clockElement.innerText = utcDateTime;
        clockElement.classList.add('fade');
        setTimeout(() => clockElement.classList.remove('fade'), 1000);
    }
}, 1000);

// CSS Animation
const style = document.createElement('style');
style.innerHTML = `
.fade {
    opacity: 0;
    transition: opacity 0.5s ease;
}
`;
document.head.appendChild(style);
