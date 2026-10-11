import { debounce, $, $$ } from './utils.js';

class AnimationManager {
    constructor() {
        this.observers = [];
        this.handles = {};
        this.init();
    }

    init() {
        this.setupIntersectionObservers();
        this.setupScrollAnimations();
        this.setupResizeHandler();
        this.setupCursorTracking();
    }

    setupCursorTracking() {
        const canvas = document.getElementById('spotlightCanvas');
        if (!canvas) {
            console.log("Canvas not found");
            return;
        }

        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;

        const resizeCanvas = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // ======= INTERACTION STATE =======
        let mouseX = width / 2;
        let mouseY = height / 2;
        let pos = { x: width / 2, y: height / 2 };

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            pos.x = e.clientX;
            pos.y = e.clientY;
        });

        window.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                pos.x = e.touches[0].pageX;
                pos.y = e.touches[0].pageY;
            }
        });
        window.addEventListener('touchmove', (e) => {
            if (e.touches) {
                pos.x = e.touches[0].pageX;
                pos.y = e.touches[0].pageY;
            }
        });

        // ======= SPOTLIGHT STATE (Dark Mode) =======
        const config = { radius: 350, brightness: 0.25, color: '#ffffff', smoothing: 0.1 };
        let spotlightX = width / 2;
        let spotlightY = height / 2;

        // ======= TENDRILS STATE (Light Mode) =======
        let E = { friction: 0.5, trails: 20, size: 50, dampening: 0.25, tension: 0.98 };
        let lines = [];
        let f;

        function Oscillator(e) { this.init(e || {}); }
        Oscillator.prototype = {
            init: function(e) { this.phase = e.phase || 0; this.offset = e.offset || 0; this.frequency = e.frequency || 0.001; this.amplitude = e.amplitude || 1; },
            update: function() { this.phase += this.frequency; return this.offset + Math.sin(this.phase) * this.amplitude; }
        };

        function Node() { this.x = pos.x; this.y = pos.y; this.vy = 0; this.vx = 0; }

        function Line(e) { this.init(e || {}); }
        Line.prototype = {
            init: function(e) {
                this.spring = e.spring + 0.1 * Math.random() - 0.02;
                this.friction = E.friction + 0.01 * Math.random() - 0.002;
                this.nodes = [];
                for (let n = 0; n < E.size; n++) { this.nodes.push(new Node()); }
            },
            update: function() {
                let e = this.spring;
                let t = this.nodes[0];
                t.vx += (pos.x - t.x) * e;
                t.vy += (pos.y - t.y) * e;
                for (let i = 0, a = this.nodes.length; i < a; i++) {
                    t = this.nodes[i];
                    if (i > 0) {
                        let n = this.nodes[i - 1];
                        t.vx += (n.x - t.x) * e;
                        t.vy += (n.y - t.y) * e;
                        t.vx += n.vx * E.dampening;
                        t.vy += n.vy * E.dampening;
                    }
                    t.vx *= this.friction;
                    t.vy *= this.friction;
                    t.x += t.vx;
                    t.y += t.vy;
                    e *= E.tension;
                }
            },
            draw: function() {
                let e, t, n = this.nodes[0].x, i = this.nodes[0].y;
                ctx.beginPath();
                ctx.moveTo(n, i);
                let a = 1, o = this.nodes.length - 2;
                for (; a < o; a++) {
                    e = this.nodes[a];
                    t = this.nodes[a + 1];
                    n = 0.5 * (e.x + t.x);
                    i = 0.5 * (e.y + t.y);
                    ctx.quadraticCurveTo(e.x, e.y, n, i);
                }
                e = this.nodes[a];
                t = this.nodes[a + 1];
                ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
                ctx.stroke();
                ctx.closePath();
            }
        };

        // Initialize tendril objects
        f = new Oscillator({ phase: Math.random() * 2 * Math.PI, amplitude: 85, frequency: 0.0015, offset: 285 });
        for (let e = 0; e < E.trails; e++) lines.push(new Line({ spring: 0.4 + (e / E.trails) * 0.025 }));

        const draw = () => {
            ctx.globalCompositeOperation = 'source-over';
            ctx.clearRect(0, 0, width, height);

            const isLight = document.documentElement.getAttribute('data-theme') === 'light';

            if (isLight) {
                // LIGHT MODE: Magic UI Tendrils
                ctx.globalCompositeOperation = 'lighter';
                ctx.strokeStyle = 'hsla(' + Math.round(f.update()) + ',50%,50%,0.2)';
                ctx.lineWidth = 1;
                for (let t = 0; t < E.trails; t++) {
                    lines[t].update();
                    lines[t].draw();
                }
            } else {
                // DARK MODE: Spotlight
                spotlightX += (mouseX - spotlightX) * config.smoothing;
                spotlightY += (mouseY - spotlightY) * config.smoothing;

                const gradient = ctx.createRadialGradient(
                    spotlightX, spotlightY, 0,
                    spotlightX, spotlightY, config.radius
                );

                const r = parseInt(config.color.slice(1, 3), 16) || 255;
                const g = parseInt(config.color.slice(3, 5), 16) || 255;
                const b = parseInt(config.color.slice(5, 7), 16) || 255;

                gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${config.brightness})`);
                gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, width, height);
            }

            requestAnimationFrame(draw);
        };

        draw();
    }

    setupIntersectionObservers() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        // Skill bars animation
        this.skillBarsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progress = entry.target.getAttribute('data-progress');
                    entry.target.style.width = progress + '%';
                }
            });
        }, { threshold: 0.5 });

        // General fade-in animation
        this.fadeInObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    this.fadeInObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements
        $$('.skill-progress').forEach(bar => {
            bar.style.width = '0%';
            this.skillBarsObserver.observe(bar);
        });

        const animatedElements = $$('.skill-card, .project-card, .achievement-card, .timeline-item');
        animatedElements.forEach(el => {
            el.classList.add('will-animate');
            this.fadeInObserver.observe(el);
        });
    }

    setupScrollAnimations() {
        this.handles.scroll = debounce(() => {
            const sections = $$('section');
            const navLinks = $$('.nav-links a');
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (window.scrollY >= (sectionTop - 150)) {
                    current = '#' + section.id;
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === current) {
                    link.classList.add('active');
                }
            });
        }, 100);

        window.addEventListener('scroll', this.handles.scroll, { passive: true });
    }

    setupResizeHandler() {
        this.handles.resize = debounce(() => {
            // Placeholder for resize logic if needed
        }, 250);

        window.addEventListener('resize', this.handles.resize, { passive: true });
    }

    cleanup() {
        if (this.skillBarsObserver) this.skillBarsObserver.disconnect();
        if (this.fadeInObserver) this.fadeInObserver.disconnect();
        if (this.handles.scroll) window.removeEventListener('scroll', this.handles.scroll);
        if (this.handles.resize) window.removeEventListener('resize', this.handles.resize);
    }
}

export { AnimationManager };
