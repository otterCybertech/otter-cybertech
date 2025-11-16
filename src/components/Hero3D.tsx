"use client";

import { useEffect, useRef, useState } from "react";

export function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHydrated, setIsHydrated] = useState(false);
  const [particles, setParticles] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
    }>
  >([]);

  // Hydration effect
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Mouse tracking for parallax effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePos({ x, y });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      return () => container.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  // Generate floating particles with JavaScript
  useEffect(() => {
    const colors = ["#00f5ff", "#39ff14", "#bf00ff", "#ff6600"];
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.3,
      color: colors[i % colors.length],
    }));
    setParticles(newParticles);
  }, []);

  // Animate particles with JavaScript
  useEffect(() => {
    const animateParticles = () => {
      setParticles((prev) =>
        prev.map((particle) => {
          let newX = particle.x + particle.vx;
          let newY = particle.y + particle.vy;
          let newVx = particle.vx;
          let newVy = particle.vy;

          // Bounce off edges
          if (newX <= 0 || newX >= 100) newVx = -newVx;
          if (newY <= 0 || newY >= 100) newVy = -newVy;

          // Keep in bounds
          newX = Math.max(0, Math.min(100, newX));
          newY = Math.max(0, Math.min(100, newY));

          return {
            ...particle,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
          };
        })
      );
    };

    const interval = setInterval(animateParticles, 50);
    return () => clearInterval(interval);
  }, []);

  // Dynamic glow intensity based on time
  const [glowIntensity, setGlowIntensity] = useState(0.5);
  useEffect(() => {
    if (!isHydrated) return;

    const updateGlow = () => {
      const intensity = 0.3 + Math.sin(Date.now() * 0.002) * 0.4;
      setGlowIntensity(intensity);
    };

    const interval = setInterval(updateGlow, 100);
    return () => clearInterval(interval);
  }, [isHydrated]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative overflow-hidden cursor-none">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full transition-transform duration-1000 ease-out"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            animation: "grid-move 20s linear infinite",
            transform: `translate(${mousePos.x * 10}px, ${mousePos.y * 10}px)`,
          }}
        />
      </div>

      {/* JavaScript-driven floating particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 rounded-full animate-pulse"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            boxShadow: isHydrated
              ? `0 0 ${10 + Math.sin(Date.now() * 0.005 + particle.id) * 5}px ${
                  particle.color
                }`
              : `0 0 10px ${particle.color}`,
            opacity: isHydrated
              ? 0.7 + Math.sin(Date.now() * 0.003 + particle.id) * 0.3
              : 0.7,
            transform: isHydrated
              ? `scale(${
                  0.8 + Math.sin(Date.now() * 0.004 + particle.id) * 0.4
                })`
              : "scale(0.8)",
          }}
        />
      ))}

      {/* Mouse-reactive cursor glow */}
      <div
        className="absolute w-32 h-32 rounded-full pointer-events-none transition-all duration-300 ease-out"
        style={{
          left: `${mousePos.x * 100}%`,
          top: `${mousePos.y * 100}%`,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, rgba(0, 245, 255, ${
            glowIntensity * 0.3
          }) 0%, transparent 70%)`,
          filter: "blur(20px)",
        }}
      />

      {/* Floating Cyber Elements with parallax */}
      <div className="absolute inset-0">
        {/* Security Shield Icons with mouse parallax */}
        <div
          className="absolute top-20 left-10 w-16 h-20 animate-pulse transition-transform duration-700"
          style={{
            transform: `translate(${mousePos.x * 20}px, ${
              mousePos.y * 15
            }px) rotate(${mousePos.x * 5}deg)`,
          }}>
          <div
            className="w-full h-full border-2 border-cyan-400 opacity-60"
            style={{
              clipPath:
                "polygon(50% 0%, 0% 35%, 0% 100%, 50% 85%, 100% 100%, 100% 35%)",
              animation: "float-1 6s ease-in-out infinite",
            }}
          />
        </div>

        <div
          className="absolute top-40 right-20 w-12 h-15 animate-pulse delay-1000 transition-transform duration-500"
          style={{
            transform: `translate(${mousePos.x * -15}px, ${
              mousePos.y * 20
            }px) rotate(${mousePos.y * -3}deg)`,
          }}>
          <div
            className="w-full h-full border-2 border-green-400 opacity-50"
            style={{
              clipPath:
                "polygon(50% 0%, 0% 35%, 0% 100%, 50% 85%, 100% 100%, 100% 35%)",
              animation: "float-2 8s ease-in-out infinite",
            }}
          />
        </div>

        {/* Interactive Lock Icons */}
        <div
          className="absolute bottom-32 left-20 w-8 h-12 animate-bounce transition-transform duration-600 hover:scale-110"
          style={{
            transform: `translate(${mousePos.x * 10}px, ${mousePos.y * -10}px)`,
          }}>
          <div className="w-full h-8 border-2 border-purple-400 rounded-b opacity-70" />
          <div className="w-5 h-6 border-2 border-purple-400 border-b-0 rounded-t-full mx-auto -mt-3 opacity-70" />
        </div>

        <div
          className="absolute top-60 right-10 w-6 h-10 animate-bounce delay-500 transition-transform duration-700 hover:scale-125"
          style={{
            transform: `translate(${mousePos.x * -8}px, ${mousePos.y * 12}px)`,
          }}>
          <div className="w-full h-6 border-2 border-orange-400 rounded-b opacity-60" />
          <div className="w-4 h-5 border-2 border-orange-400 border-b-0 rounded-t-full mx-auto -mt-2 opacity-60" />
        </div>

        {/* Dynamic Hexagonal Tech Nodes */}
        <div
          className="absolute top-32 left-1/2 w-10 h-10 animate-spin transition-all duration-1000"
          style={{
            animationDuration: `${10 - mousePos.x * 5}s`,
            transform: `translate(${mousePos.x * 25}px, ${mousePos.y * 20}px)`,
            filter: `brightness(${1 + mousePos.x * 0.5})`,
          }}>
          <div
            className="w-full h-full border border-cyan-300 opacity-50"
            style={{
              clipPath:
                "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
            }}
          />
        </div>

        <div
          className="absolute bottom-40 right-1/3 w-8 h-8 animate-spin transition-all duration-800"
          style={{
            animationDuration: `${15 - mousePos.y * 8}s`,
            transform: `translate(${mousePos.x * -18}px, ${
              mousePos.y * -15
            }px)`,
            opacity: 0.4 + mousePos.y * 0.3,
          }}>
          <div
            className="w-full h-full border border-green-300 opacity-40"
            style={{
              clipPath:
                "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
            }}
          />
        </div>

        {/* Data Flow Lines with dynamic intensity */}
        <div
          className="absolute top-1/2 left-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse transition-all duration-1000"
          style={{
            width: `${120 + mousePos.x * 100}px`,
            opacity: 0.6 + mousePos.x * 0.4,
            filter: `blur(${mousePos.x * 2}px)`,
          }}
        />
        <div
          className="absolute top-1/3 right-0 h-px bg-gradient-to-r from-transparent via-green-400 to-transparent animate-pulse delay-700 transition-all duration-800"
          style={{
            width: `${160 + mousePos.y * 80}px`,
            opacity: 0.5 + mousePos.y * 0.3,
          }}
        />
        <div
          className="absolute bottom-1/3 left-1/4 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-pulse delay-1000 transition-all duration-600"
          style={{
            width: `${96 + mousePos.x * 60}px`,
            opacity: isHydrated
              ? 0.4 + Math.sin(Date.now() * 0.005) * 0.3
              : 0.4,
          }}
        />

        {/* Enhanced Orbiting Particles */}
        <div
          className="absolute top-1/2 left-1/2 w-2 h-2 -mt-1 -ml-1 transition-transform duration-1000"
          style={{
            transform: `translate(${mousePos.x * 30}px, ${
              mousePos.y * 30
            }px) scale(${1 + mousePos.x * 0.5})`,
          }}>
          <div
            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-80"
            style={{
              animation: `orbit-1 ${8 - mousePos.x * 3}s linear infinite`,
              boxShadow: `0 0 ${5 + glowIntensity * 10}px #00f5ff`,
            }}
          />
          <div
            className="absolute w-1 h-1 bg-green-400 rounded-full opacity-70"
            style={{
              animation: `orbit-2 ${
                12 - mousePos.y * 4
              }s linear infinite reverse`,
              boxShadow: `0 0 ${3 + glowIntensity * 8}px #39ff14`,
            }}
          />
          <div
            className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-60"
            style={{
              animation: `orbit-3 ${15 - mousePos.x * 2}s linear infinite`,
              boxShadow: `0 0 ${4 + glowIntensity * 6}px #bf00ff`,
            }}
          />
        </div>

        {/* Interactive Center Core */}
        <div
          className="absolute top-1/2 left-1/2 -mt-3 -ml-3 transition-all duration-500 hover:scale-150"
          style={{
            transform: `scale(${1 + mousePos.x * 0.3 + mousePos.y * 0.2})`,
            filter: `brightness(${1 + glowIntensity})`,
          }}>
          <div
            className="w-6 h-6 border border-orange-400 rounded opacity-70 animate-ping"
            style={{
              boxShadow: `0 0 ${10 + glowIntensity * 20}px #ff6600`,
            }}
          />
          <div
            className="absolute inset-1 border border-cyan-400 rounded opacity-50 animate-pulse"
            style={{
              boxShadow: `inset 0 0 ${5 + glowIntensity * 10}px #00f5ff`,
            }}
          />
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes grid-move {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 50px 50px;
          }
        }

        @keyframes float-1 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }

        @keyframes float-2 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(-3deg);
          }
        }

        @keyframes orbit-1 {
          0% {
            transform: rotate(0deg) translateX(60px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(60px) rotate(-360deg);
          }
        }

        @keyframes orbit-2 {
          0% {
            transform: rotate(0deg) translateX(40px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(40px) rotate(-360deg);
          }
        }

        @keyframes orbit-3 {
          0% {
            transform: rotate(0deg) translateX(80px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(80px) rotate(-360deg);
          }
        }
      `}</style>
    </div>
  );
}
