document.addEventListener('DOMContentLoaded', () => {
    const clickBtn = document.getElementById('click-me');
    const overlay = document.getElementById('overlay');
    const closeBtn = document.getElementById('close-btn');
    const folderWrap = document.getElementById('folder-wrap');

    clickBtn.onclick = function() {
        // 1. Show the overlay background
        overlay.style.display = 'flex';
        overlay.style.opacity = '1';
        
        // 2. Trigger the "Open" class after a tiny delay
        setTimeout(() => {
            overlay.classList.add('open-card');
            createParticles();
        }, 50);
    };

    closeBtn.onclick = function() {
        // 1. First, close the folder/letter
        overlay.classList.remove('open-card');
        
        // 2. Wait for the folder to swing shut, then shrink the whole view
        setTimeout(() => {
            folderWrap.classList.add('closing-card');
            overlay.style.opacity = '0';
        }, 600);

        // 3. Completely hide after all transitions finish
        setTimeout(() => {
            overlay.style.display = 'none';
            folderWrap.classList.remove('closing-card');
        }, 1200);
    };

    function createParticles() {
        const emojis = ['💖', '✨', '🌸', '🤍'];
        for (let i = 0; i < 20; i++) {
            const p = document.createElement('div');
            p.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            p.style.position = 'fixed';
            p.style.left = Math.random() * 100 + 'vw';
            p.style.top = '100vh';
            p.style.zIndex = '99999';
            p.style.fontSize = '24px';
            p.style.transition = `transform ${Math.random() * 2 + 2}s ease-out, opacity 2s`;
            document.body.appendChild(p);

            setTimeout(() => {
                p.style.transform = `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
                p.style.opacity = '0';
            }, 100);
            setTimeout(() => p.remove(), 4500);
        }
    }
});