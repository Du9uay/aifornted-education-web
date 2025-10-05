import React, { useEffect, useRef } from 'react';

const GlobalBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<any[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置画布大小
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 粒子类 - 代表AI神经网络节点
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      opacity: number;
      pulsePhase: number;
      connectionRadius: number;
      color: string;
      canvasWidth: number;
      canvasHeight: number;

      constructor(width: number, height: number) {
        this.canvasWidth = width;
        this.canvasHeight = height;
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.connectionRadius = 150;
        
        // 随机选择颜色：蓝色系或紫色系
        const colors = ['59, 130, 246', '139, 92, 246', '6, 182, 212'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        // 基础运动
        this.x += this.vx;
        this.y += this.vy;

        // 边界反弹
        if (this.x < 0 || this.x > this.canvasWidth) this.vx = -this.vx;
        if (this.y < 0 || this.y > this.canvasHeight) this.vy = -this.vy;

        // 脉冲效果
        this.pulsePhase += 0.02;
        this.opacity = 0.3 + Math.sin(this.pulsePhase) * 0.2;

        // 鼠标交互 - 粒子会被鼠标轻微吸引
        const dx = mouseRef.current.x - this.x;
        const dy = mouseRef.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 200) {
          const force = (200 - distance) / 200 * 0.02;
          this.vx += dx / distance * force;
          this.vy += dy / distance * force;
        }

        // 限制速度
        const maxSpeed = 0.5;
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > maxSpeed) {
          this.vx = (this.vx / speed) * maxSpeed;
          this.vy = (this.vy / speed) * maxSpeed;
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
        ctx.fill();
        
        // 光晕效果
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 3);
        gradient.addColorStop(0, `rgba(${this.color}, ${this.opacity * 0.5})`);
        gradient.addColorStop(1, `rgba(${this.color}, 0)`);
        ctx.fillStyle = gradient;
        ctx.fill();
      }
    }

    // 创建粒子
    const particleCount = 80;
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push(new Particle(canvas.width, canvas.height));
    }

    // 绘制连线 - 模拟神经网络连接
    const drawConnections = () => {
      for (let i = 0; i < particlesRef.current.length; i++) {
        const particle1 = particlesRef.current[i];
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const particle2 = particlesRef.current[j];
          const dx = particle1.x - particle2.x;
          const dy = particle1.y - particle2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < particle1.connectionRadius) {
            const opacity = (1 - distance / particle1.connectionRadius) * 0.2;
            ctx.beginPath();
            ctx.moveTo(particle1.x, particle1.y);
            ctx.lineTo(particle2.x, particle2.y);
            
            // 使用渐变线条
            const gradient = ctx.createLinearGradient(
              particle1.x, particle1.y, particle2.x, particle2.y
            );
            gradient.addColorStop(0, `rgba(${particle1.color}, ${opacity})`);
            gradient.addColorStop(1, `rgba(${particle2.color}, ${opacity})`);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    // 动画循环
    const animate = () => {
      // 渐变背景
      const bgGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      bgGradient.addColorStop(0, '#0a0e27');
      bgGradient.addColorStop(0.5, '#0f172a');
      bgGradient.addColorStop(1, '#1e1b4b');
      
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 添加网格背景
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.03)';
      ctx.lineWidth = 0.5;
      const gridSize = 50;
      
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // 绘制连线
      drawConnections();

      // 更新和绘制粒子
      particlesRef.current.forEach(particle => {
        particle.update();
        particle.draw(ctx);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    // 鼠标移动事件
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    // 启动动画
    animate();

    // 清理
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: -1 }}
      />
      
      {/* 额外的装饰性渐变层 */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: -1 }}>
        {/* 顶部光晕 */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        
        {/* 底部光晕 */}
        <div 
          className="absolute bottom-0 right-0 w-[600px] h-[400px]"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />

        {/* 代码流效果 - 模拟代码在背景流动 */}
        <div className="absolute inset-0 overflow-hidden opacity-5">
          <div className="code-stream">
            {Array.from({ length: 5 }, (_, i) => (
              <div
                key={i}
                className="absolute text-tech-blue-300 font-mono text-xs whitespace-nowrap"
                style={{
                  left: `${Math.random() * 100}%`,
                  animation: `codeFlow ${15 + i * 3}s linear infinite`,
                  animationDelay: `${i * 2}s`,
                }}
              >
                {`const AI = { transform: 'future', optimize: true, learn: async () => {...} }`}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes codeFlow {
          from {
            transform: translateY(-100px);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
          }
          90% {
            opacity: 0.5;
          }
          to {
            transform: translateY(calc(100vh + 100px));
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .code-stream {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default GlobalBackground;