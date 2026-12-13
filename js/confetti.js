
(function () {
    "use strict";

    let canvas;
    let context;
    let particles = [];
    let animationFrame = null;
    let running = false;

    const COLORS = [
        "#FF4D6D",
        "#FFB3C1",
        "#E8A4FF",
        "#FFFFFF",
        "#FFD166",
        "#C084FC"
    ];

    function initializeCanvas() {
        canvas = document.getElementById("confettiCanvas");

        if (!canvas) return false;

        context = canvas.getContext("2d");

        if (!context) return false;

        resizeCanvas();

        return true;
    }

    function resizeCanvas() {
        if (!canvas) return;

        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = window.innerWidth * ratio;
        canvas.height = window.innerHeight * ratio;

        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;

        context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function createParticle() {
        const width = window.innerWidth;

        return {
            x: Math.random() * width,
            y: -20 - Math.random() * 150,
            width: 4 + Math.random() * 7,
            height: 5 + Math.random() * 10,
            speedX: (Math.random() - 0.5) * 4,
            speedY: 2 + Math.random() * 5,
            rotation: Math.random() * Math.PI,
            rotationSpeed: (Math.random() - 0.5) * 0.15,
            color: COLORS[
                Math.floor(Math.random() * COLORS.length)
            ],
            opacity: 1,
            shape: Math.random() > 0.5 ? "rectangle" : "circle"
        };
    }

    function drawParticle(particle) {
        context.save();

        context.globalAlpha = particle.opacity;
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation);

        context.fillStyle = particle.color;

        if (particle.shape === "circle") {
            context.beginPath();

            context.arc(
                0,
                0,
                particle.width / 2,
                0,
                Math.PI * 2
            );

            context.fill();
        } else {
            context.fillRect(
                -particle.width / 2,
                -particle.height / 2,
                particle.width,
                particle.height
            );
        }

        context.restore();
    }

    function animate() {
        if (!running || !context) return;

        context.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.rotation += particle.rotationSpeed;

            particle.speedY += 0.025;
            particle.opacity -= 0.0015;

            drawParticle(particle);
        });

        particles = particles.filter(particle =>
            particle.y < window.innerHeight + 30 &&
            particle.opacity > 0
        );

        if (particles.length > 0) {
            animationFrame = requestAnimationFrame(animate);
        } else {
            stop();
        }
    }

    function start() {
        if (running) return;

        if (!canvas && !initializeCanvas()) return;

        running = true;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            stop();
            return;
        }

        particles = Array.from(
            { length: 180 },
            createParticle
        );

        canvas.classList.add("confetti-active");

        animate();

        // Remove any remaining canvas animation after a reasonable period.
        setTimeout(() => {
            if (running) stop();
        }, 9000);
    }

    function stop() {
        running = false;

        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        if (context && canvas) {
            context.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );
        }

        particles = [];

        if (canvas) {
            canvas.classList.remove("confetti-active");
        }
    }

    window.addEventListener("resize", resizeCanvas);

    window.LoveConfetti = {
        start,
        stop
    };
})();
