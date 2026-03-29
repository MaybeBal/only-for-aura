/**
 * Final Refined Aura's Birthday Script
 * Sky Blue Theme with Clouds, Paper Planes, and Falling Particles
 */

document.addEventListener('DOMContentLoaded', () => {

    // 0. Force scroll to top on refresh
    window.scrollTo(0, 0);
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    // 1. Particle Logic (Falling Stars/Petals)
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let isCelebrating = false;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class FallingParticle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = Math.random() * 5 + 2;
            this.speed = Math.random() * 1 + 0.5; // Slow falling
            this.angle = Math.random() * Math.PI * 2;
            this.spin = Math.random() * 0.02 - 0.01;
            this.opacity = Math.random() * 0.3 + 0.2; // Very subtle
        }
        update() {
            this.y += this.speed;
            this.x += Math.sin(this.angle) * 0.5;
            this.angle += this.spin;
            if (this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(100, 181, 246, ${this.opacity})`; // Soft blue
            ctx.fill();
        }
    }

    // Only create 15 subtle particles so it's not too much
    for (let i = 0; i < 15; i++) {
        particles.push(new FallingParticle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (isCelebrating) {
            particles.forEach(p => {
                p.update();
                p.draw();
            });
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // 2. Start Logic
    const startBtn = document.getElementById('start-btn');
    const overlay = document.getElementById('initial-overlay');
    const mainApp = document.getElementById('main-app');
    const bgMusic = document.getElementById('bg-music');
    
    // Set a moderate background volume
    bgMusic.volume = 0.4;

    startBtn.addEventListener('click', () => {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.classList.add('hidden');
            mainApp.classList.remove('hidden');
            mainApp.classList.add('visible-block');
            
            // Start the falling particles
            isCelebrating = true;

            // Celebration Confetti (Subtle)
            confetti({
                particleCount: 40,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#64b5f6', '#bbdefb', '#ffffff']
            });

            // Music
            bgMusic.play().catch(e => console.log('Audio needs user interaction'));
            
            // Show music toggle
            const musicToggle = document.getElementById('music-toggle');
            musicToggle.classList.remove('hidden');
            musicToggle.classList.add('playing');
            
            initScrollReveal();
            startPlaneAnimation();
        }, 1000);
    });

    // 3. Countdown Logic (Target: April 7, 2026 - Indonesian Time GMT+7)
    const targetDate = new Date('2026-04-07T00:00:00+07:00').getTime();
    const easterEgg = document.getElementById('easter-egg');
    const countdownSec = document.getElementById('countdown');
    const dEl = document.getElementById('days');
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('minutes');
    const sEl = document.getElementById('seconds');

    const updateCountdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        // Time calculations
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Update UI
        dEl.innerText = days < 0 ? '00' : (days < 10 ? '0' + days : days);
        hEl.innerText = hours < 0 ? '00' : (hours < 10 ? '0' + hours : hours);
        mEl.innerText = minutes < 0 ? '00' : (minutes < 10 ? '0' + minutes : minutes);
        sEl.innerText = seconds < 0 ? '00' : (seconds < 10 ? '0' + seconds : seconds);

        // If finished
        if (distance < 0) {
            clearInterval(updateCountdown);
            revealEasterEgg();
        }
    }, 1000);

    function revealEasterEgg() {
        if (countdownSec) countdownSec.classList.add('hidden');
        if (easterEgg) easterEgg.classList.remove('hidden');
        
        confetti({
            particleCount: 150,
            spread: 160,
            origin: { y: 0.6 },
            colors: ['#64b5f6', '#bbdefb', '#ffffff']
        });
    }
    
    // 4. Interactive "Don't Click" with Typing Simulation
    const noClickBtn = document.getElementById('no-click-btn');
    const toast = document.getElementById('surprise-toast');
    const typingIndicator = document.getElementById('typing-indicator');
    const banterMessages = [
        "told you not to click 😌",
        "honestly, i'm still a bit upset about that photo..",
        "yeah fine, happy (very early) birthday Aura..",
        "stop clicking, i'm sulking right now 😒",
        "okay, you REALLY like annoying me, don't you? 🥀"
    ];
    let msgIndex = 0;
    let isProcessing = false;

    noClickBtn.addEventListener('click', () => {
        if (isProcessing) return;
        isProcessing = true;
        
        // Hide button, show typing dots
        noClickBtn.style.opacity = '0.5';
        noClickBtn.style.pointerEvents = 'none';
        typingIndicator.classList.remove('hidden');
        toast.classList.add('hidden');

        // Human-like delay
        setTimeout(() => {
            typingIndicator.classList.add('hidden');
            noClickBtn.style.opacity = '1';
            noClickBtn.style.pointerEvents = 'auto';
            
            toast.innerText = banterMessages[msgIndex];
            toast.classList.remove('hidden');
            
            msgIndex = (msgIndex + 1) % banterMessages.length;
            isProcessing = false;

            confetti({
                particleCount: 15,
                spread: 40,
                origin: { y: 0.8 },
                colors: ['#64b5f6']
            });
        }, 1200);
    });

    // 5. Fake Ending Twist
    const checkEndBtn = document.getElementById('check-end-btn');
    const twistMessage = document.getElementById('twist-message');

    checkEndBtn.addEventListener('click', () => {
        twistMessage.classList.remove('hidden');
        document.getElementById('final-card').classList.remove('hidden');
        checkEndBtn.classList.add('hidden');
        
        const end = Date.now() + (2 * 1000);
        const colors = ['#64b5f6', '#ffffff'];

        (function frame() {
            confetti({ particleCount: 1, angle: 60, spread: 55, origin: { x: 0 }, colors });
            confetti({ particleCount: 1, angle: 120, spread: 55, origin: { x: 1 }, colors });
            if (Date.now() < end) requestAnimationFrame(frame);
        }());
    });

    // 6. Scroll Reveal Observer
    function initScrollReveal() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
    }

    // Smooth Scroll
    document.querySelectorAll('.scroll-to').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.getAttribute('data-target'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });

    // 10. Cursor Glow & Scroll Progress
    const glow = document.getElementById('cursor-glow');
    const progressBar = document.getElementById('progress-bar');

    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });

    // 7. Security (Extra) - Disable Right Click and Copy
    document.addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('copy', e => e.preventDefault());
    document.addEventListener('keydown', e => {
        if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's')) e.preventDefault();
    });

    // 8. Music Toggle Interaction
    const musicBtn = document.getElementById('music-toggle');
    musicBtn.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicBtn.classList.add('playing');
        } else {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
        }
    });

    // 9. Paper Plane Routine
    function startPlaneAnimation() {
        const plane = document.getElementById('plane');
        
        function triggerPlane() {
            // Random start height
            const startY = Math.random() * (window.innerHeight - 100);
            plane.style.top = startY + 'px';
            plane.classList.add('animate-plane');
            
            setTimeout(() => {
                plane.classList.remove('animate-plane');
            }, 8000);
        }

        // Fly every 15 seconds
        setInterval(triggerPlane, 15000);
        setTimeout(triggerPlane, 2000); // Initial fly
    }

});
