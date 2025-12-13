/**
 * Dynamic Constructivism Background (Physics Flow)
 * Creates an organic, kinetic geometric composition.
 * Shapes float with inertia and are gently influenced by the mouse.
 */

(function () {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;

    // Configuration
    const config = {
        shapeCount: 10, // Reduced density
        colors: [
            'rgba(230, 128, 18, 0.2)', // Accent Orange (Lower opacity)
            'rgba(0, 47, 94, 0.2)',    // Brand Blue (Lower opacity)
            'rgba(65, 65, 65, 0.2)',   // Dark Grey (Lower opacity)
            'rgba(200, 200, 200, 0.2)' // Light Grey (Lower opacity)
        ],
        mouseRadius: 400,
        mouseForce: 0.5, // Gentle push
        friction: 0.98,   // Air resistance (lower = more drag)
        baseSpeed: 0.02   // Ambient movement
    };

    console.log("Constructivism Physics Background script loaded");

    let mouse = { x: -9999, y: -9999 };

    function Shape(type) {
        this.type = type;

        // Position
        this.x = Math.random() * width;
        this.y = Math.random() * height;

        // Velocity
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;

        // Acceleration
        this.ax = 0;
        this.ay = 0;

        // Rotation
        this.angle = Math.random() * Math.PI * 2;
        this.vAngle = (Math.random() - 0.5) * 0.005;

        // Properties
        this.size = Math.random() * 120 + 40;
        this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
        this.mass = this.size / 40; // Larger shapes are heavier
    }

    Shape.prototype.update = function () {
        // 1. Interactive Force from Mouse (Repulsion)
        let dx = this.x - mouse.x;
        let dy = this.y - mouse.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < config.mouseRadius) {
            let force = (config.mouseRadius - dist) / config.mouseRadius;
            let dirX = dx / dist;
            let dirY = dy / dist;

            // F = ma -> a = F/m
            // Gentle push away
            this.ax += dirX * force * config.mouseForce / this.mass;
            this.ay += dirY * force * config.mouseForce / this.mass;
        }

        // 2. Ambient Drift (Perlin-ish noise or simple random wander)
        // We just add a tiny random force to keep them "alive"
        this.ax += (Math.random() - 0.5) * 0.005;
        this.ay += (Math.random() - 0.5) * 0.005;

        // 3. Apply Acceleration to Velocity
        this.vx += this.ax;
        this.vy += this.ay;

        // 4. Apply Velocity to Position
        this.x += this.vx;
        this.y += this.vy;
        this.angle += this.vAngle;

        // 5. Friction & Reset Acceleration
        this.vx *= config.friction;
        this.vy *= config.friction;
        this.ax = 0;
        this.ay = 0;

        // 6. Wrap Around Edges
        const margin = 200;
        if (this.x < -margin) this.x = width + margin;
        if (this.x > width + margin) this.x = -margin;
        if (this.y < -margin) this.y = height + margin;
        if (this.y > height + margin) this.y = -margin;
    };

    Shape.prototype.draw = function (ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2; // Thicker lines for bold look

        if (this.type === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 4, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.type === 'ring') {
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.stroke();
            // Accent dot
            ctx.beginPath();
            ctx.arc(this.size / 2, 0, 4, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.type === 'line') {
            ctx.beginPath();
            ctx.moveTo(-this.size, 0);
            ctx.lineTo(this.size, 0);
            ctx.stroke();
            // Cross hatch on line
            ctx.beginPath();
            ctx.moveTo(0, -10);
            ctx.lineTo(0, 10);
            ctx.stroke();
        } else if (this.type === 'rect') {
            ctx.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size);
        } else if (this.type === 'triangle') {
            ctx.beginPath();
            ctx.moveTo(0, -this.size / 2);
            ctx.lineTo(this.size / 2, this.size / 2);
            ctx.lineTo(-this.size / 2, this.size / 2);
            ctx.closePath();
            // Half filled triangle for style
            ctx.save();
            ctx.clip();
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size, -this.size, this.size, this.size * 2);
            ctx.restore();
            ctx.stroke();
        } else if (this.type === 'cross') {
            const s = this.size / 2;
            ctx.beginPath();
            ctx.moveTo(-s, 0); ctx.lineTo(s, 0);
            ctx.moveTo(0, -s); ctx.lineTo(0, s);
            ctx.stroke();
        }

        ctx.restore();
    };

    const shapes = [];

    function initShapes() {
        shapes.length = 0;
        // Constructivist vocabulary
        const types = ['circle', 'ring', 'ring', 'line', 'line', 'rect', 'triangle', 'cross'];

        for (let i = 0; i < config.shapeCount; i++) {
            let t = types[Math.floor(Math.random() * types.length)];
            shapes.push(new Shape(t));
        }
    }

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initShapes();
    }

    function animate() {
        requestAnimationFrame(animate);

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);

        // Blending mode for "Overprint" aesthetic
        ctx.globalCompositeOperation = 'multiply';

        shapes.forEach(shape => {
            shape.update();
            shape.draw(ctx);
        });

        ctx.globalCompositeOperation = 'source-over';
    }

    // Event Listeners
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    // Init
    resize();
    animate();

})();
