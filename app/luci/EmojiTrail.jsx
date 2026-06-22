"use client";

import { useEffect } from "react";

export default function EmojiTrail() {
  useEffect(() => {
    let lastTime = 0;
    const colors = ["text-pink-300", "text-pink-400", "text-yellow-400"];
    
    const svgContent = `<svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%"><path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z"/></svg>`;

    const handleMouseMove = (e) => {
      const now = Date.now();
      if (now - lastTime < 60) return; // Throttle to prevent performance issues
      lastTime = now;

      const star = document.createElement("span");
      star.innerHTML = svgContent;
      
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      // Randomize size slightly (between 12px and 28px)
      const size = 12 + Math.random() * 16; 
      
      star.className = `pointer-events-none fixed z-[9999] animate-trail ${randomColor}`;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${e.clientX}px`;
      star.style.top = `${e.clientY}px`;
      
      // Random horizontal drift between -10px and 10px
      const drift = (Math.random() - 0.5) * 20;
      star.style.setProperty('--drift', `${drift}px`);
      
      // Random rotation
      const rot = (Math.random() - 0.5) * 45;
      star.style.setProperty('--rot', `${rot}deg`);

      document.body.appendChild(star);

      // Clean up DOM element after animation ends
      setTimeout(() => {
        star.remove();
      }, 800);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return null;
}
