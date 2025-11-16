"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

interface HoverElement {
  element: HTMLElement;
  rect: DOMRect;
  type: "card" | "button" | "link";
  color: string;
  intensity: number;
}

export function MouseTracker() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hoveredElement, setHoveredElement] = useState<HoverElement | null>(
    null
  );
  const [isVisible, setIsVisible] = useState(false);

  // Background gradient that follows mouse with slower, smoother movement
  const bgX = useSpring(mouseX, { damping: 30, stiffness: 100 });
  const bgY = useSpring(mouseY, { damping: 30, stiffness: 100 });

  // Transform motion values to background strings
  const backgroundGradient = useTransform([bgX, bgY], ([x, y]) => {
    // Always show the base gradient, just change color when hovering
    const baseColor = hoveredElement?.color || "#00f5ff";
    const baseIntensity = 0.15; // Keep consistent intensity
    const alpha = Math.round(baseIntensity * 255)
      .toString(16)
      .padStart(2, "0");
    return `radial-gradient(60px circle at ${x}px ${y}px, ${baseColor}${alpha} 0%, transparent 70%)`;
  });

  const secondaryGradient = useTransform(
    [bgX, bgY],
    ([x, y]) =>
      `radial-gradient(120px circle at ${x}px ${y}px, rgba(57, 255, 20, 0.03) 0%, transparent 80%)`
  );

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);
    const handleScroll = () => {
      setHoveredElement(null);
    };

    // Store current hovered elements to manage event listeners
    const currentHoveredElements = new Set<HTMLElement>();

    // Function to add mouseleave listener to an element
    const addMouseLeaveListener = (element: HTMLElement) => {
      if (!currentHoveredElements.has(element)) {
        currentHoveredElements.add(element);
        element.addEventListener("mouseleave", handleElementMouseLeave);
      }
    };

    // Function to remove mouseleave listener from an element
    const removeMouseLeaveListener = (element: HTMLElement) => {
      if (currentHoveredElements.has(element)) {
        currentHoveredElements.delete(element);
        element.removeEventListener("mouseleave", handleElementMouseLeave);
      }
    };

    // Handle when mouse leaves a hoverable element
    const handleElementMouseLeave = (e: Event) => {
      const element = e.target as HTMLElement;
      // Clear hover state when leaving the element
      setHoveredElement((prev) => {
        if (prev && prev.element === element) {
          removeMouseLeaveListener(element);
          return null;
        }
        return prev;
      });
    };

    // Detect hoverable elements
    const detectHoverElements = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Check if hovering over cards, buttons, or interactive elements
      const cardElement = target.closest(
        '.glass, .border-glow, [data-hover="card"]'
      );
      const buttonElement = target.closest(
        'button, .btn, [role="button"], [data-hover="button"]'
      );
      const linkElement = target.closest(
        'a, [role="link"], [data-hover="link"]'
      );

      if (cardElement) {
        const rect = cardElement.getBoundingClientRect();

        // Extract colors from CSS variables or computed styles
        let color = "#00f5ff"; // Default cyber blue
        let intensity = 0.2;

        if (cardElement.classList.contains("glass")) {
          color = "#00f5ff";
          intensity = 0.25;
        } else if (cardElement.classList.contains("border-glow")) {
          color = "#294e72";
          intensity = 0.3;
        }

        const newHoveredElement = {
          element: cardElement as HTMLElement,
          rect,
          type: "card" as const,
          color,
          intensity,
        };

        setHoveredElement((prev) => {
          // If we're hovering a different element, clean up the previous one
          if (prev && prev.element !== cardElement) {
            removeMouseLeaveListener(prev.element);
          }

          // Add mouseleave listener to the new element
          addMouseLeaveListener(cardElement as HTMLElement);

          return newHoveredElement;
        });
      } else if (buttonElement) {
        const rect = buttonElement.getBoundingClientRect();
        const newHoveredElement = {
          element: buttonElement as HTMLElement,
          rect,
          type: "button" as const,
          color: "#39ff14",
          intensity: 0.4,
        };

        setHoveredElement((prev) => {
          if (prev && prev.element !== buttonElement) {
            removeMouseLeaveListener(prev.element);
          }

          addMouseLeaveListener(buttonElement as HTMLElement);

          return newHoveredElement;
        });
      } else if (linkElement) {
        const rect = linkElement.getBoundingClientRect();
        const newHoveredElement = {
          element: linkElement as HTMLElement,
          rect,
          type: "link" as const,
          color: "#bf00ff",
          intensity: 0.25,
        };

        setHoveredElement((prev) => {
          if (prev && prev.element !== linkElement) {
            removeMouseLeaveListener(prev.element);
          }

          addMouseLeaveListener(linkElement as HTMLElement);

          return newHoveredElement;
        });
      } else {
        // Clear hover state if not over any hoverable element
        setHoveredElement((prev) => {
          if (prev) {
            removeMouseLeaveListener(prev.element);
          }
          return null;
        });
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mousemove", detectHoverElements);
    window.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mousemove", detectHoverElements);
      window.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);

      // Clean up all mouseleave listeners
      currentHoveredElements.forEach((element) => {
        element.removeEventListener("mouseleave", handleElementMouseLeave);
      });
      currentHoveredElements.clear();
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Dynamic background gradient that follows mouse */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: backgroundGradient,
          zIndex: 1,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Secondary ambient glow */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: secondaryGradient,
          zIndex: 1,
        }}
        animate={{
          opacity: isVisible ? 0.7 : 0,
        }}
        transition={{ duration: 0.8 }}
      />

      {/* Particle trail dot */}
      <motion.div
        className="fixed pointer-events-none w-2 h-2 rounded-full"
        style={{
          left: bgX,
          top: bgY,
          x: -4,
          y: -4,
          background: hoveredElement?.color || "rgba(0, 245, 255, 0.6)",
          boxShadow: `0 0 10px ${hoveredElement?.color || "#00f5ff"}`,
          zIndex: 10,
        }}
        animate={{
          opacity: isVisible && !hoveredElement ? 0.8 : 0,
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Card border effect */}
      {hoveredElement && (
        <motion.div
          className="fixed pointer-events-none rounded-xl border-2"
          style={{
            left: hoveredElement.rect.left - 2,
            top: hoveredElement.rect.top - 2,
            width: hoveredElement.rect.width + 4,
            height: hoveredElement.rect.height + 4,
            borderColor: hoveredElement.color,
            boxShadow: `0 0 15px ${hoveredElement.color}80`,
            zIndex: 10,
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
        />
      )}


    </>
  );
}
