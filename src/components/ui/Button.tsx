"use client";

import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";
import { forwardRef, ReactNode, useRef, useState } from "react";

interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "ref" | "children"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "cyber" | "neon";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
  magnetic?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      glow = false,
      magnetic = true,
      icon,
      children,
      onMouseMove,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const baseClasses =
      "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#00f5ff] focus:ring-offset-2 focus:ring-offset-[#0a0a0f] disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group";

    const variants = {
      primary:
        "bg-gradient-to-r from-[#0099cc] to-[#1a3a52] text-white hover:shadow-2xl hover:shadow-[#00f5ff]/50 border border-transparent",
      secondary:
        "bg-[#1a1a2e] border border-[#2a2a4a] text-white hover:bg-[#252546] hover:border-[#00f5ff] hover:shadow-lg hover:shadow-[#00f5ff]/25 glass",
      outline:
        "border-2 border-[#00f5ff] text-[#00f5ff] bg-transparent hover:bg-[#00f5ff] hover:text-black hover:shadow-2xl hover:shadow-[#00f5ff]/50 glass backdrop-blur-sm",
      ghost:
        "text-white hover:bg-[#1a1a2e] hover:text-[#00f5ff] border border-transparent hover:border-[#00f5ff]/30",
      cyber:
        "bg-gradient-to-r from-[#0a0a0f] via-[#1a1a2e] to-[#0a0a0f] border-2 border-[#00f5ff] text-[#00f5ff] hover:bg-gradient-to-r hover:from-[#00f5ff]/10 hover:via-[#294e72]/10 hover:to-[#00f5ff]/10 hover:shadow-2xl hover:shadow-[#00f5ff]/60",
      neon: "bg-black border-2 border-[#294e72] text-[#294e72] hover:bg-[#294e72]/10 hover:shadow-2xl hover:shadow-[#294e72]/60 hover:text-[#294e72]",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm gap-2",
      md: "px-6 py-3 text-base gap-2",
      lg: "px-8 py-4 text-lg gap-3",
    };

    const glowClass = glow ? "animate-pulse-glow" : "";

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (magnetic && buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        setMousePosition({ x: x * 0.15, y: y * 0.15 });
      }
      onMouseMove?.(e);
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
      setMousePosition({ x: 0, y: 0 });
      setIsHovered(false);
      onMouseLeave?.(e);
    };

    const handleMouseEnter = () => {
      setIsHovered(true);
    };

    return (
      <motion.button
        ref={(node) => {
          buttonRef.current = node;
          if (typeof ref === "function") {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          glowClass,
          className
        )}
        style={{
          transform: magnetic
            ? `translate(${mousePosition.x}px, ${mousePosition.y}px)`
            : undefined,
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{
          scale: 1.05,
          transition: { duration: 0.2 },
        }}
        whileTap={{ scale: 0.95 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        data-hover="button"
        {...props}>
        {/* Animated background layers */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              variant === "cyber"
                ? "linear-gradient(45deg, transparent 30%, rgba(0, 245, 255, 0.1) 50%, transparent 70%)"
                : variant === "neon"
                ? "linear-gradient(45deg, transparent 30%, rgba(41, 78, 114, 0.1) 50%, transparent 70%)"
                : "linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%)",
          }}
        />

        {/* Shine effect overlay */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={{ x: "-100%", skewX: -45 }}
            animate={{ x: "100%", skewX: -45 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        )}

        {/* Pulse rings for primary/cyber buttons */}
        {(variant === "primary" || variant === "cyber") && isHovered && (
          <>
            <motion.div
              className="absolute inset-0 rounded-lg border-2 border-[#00f5ff]"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 rounded-lg border-2 border-[#294e72]"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 1.4, opacity: 0 }}
              transition={{ duration: 1, delay: 0.2, repeat: Infinity }}
            />
          </>
        )}

        {/* Corner decorations for cyber variant */}
        {variant === "cyber" && (
          <>
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00f5ff]" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#294e72]" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#294e72]" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00f5ff]" />
          </>
        )}

        {/* Icon and text content */}
        <div className="relative z-10 flex items-center justify-center gap-2">
          {icon && (
            <motion.div
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0">
              {icon}
            </motion.div>
          )}
          <span>{children}</span>
        </div>

        {/* Trailing particles effect for hover */}
        {isHovered && variant === "primary" && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-[#00f5ff] rounded-full"
                initial={{
                  x: "50%",
                  y: "50%",
                  scale: 0,
                }}
                animate={{
                  x: `${50 + (Math.random() - 0.5) * 100}%`,
                  y: `${50 + (Math.random() - 0.5) * 100}%`,
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.1,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              />
            ))}
          </motion.div>
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button };
