import { motion } from "framer-motion";
import { Lock, Shield, Zap } from "lucide-react";
import { useState } from "react";

interface CenterLoadingButtonProps {
  isLoading?: boolean;
  onClick?: () => void;
  text?: string;
  loadingText?: string;
  variant?: "primary" | "secondary" | "cyber";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

export function CenterLoadingButton({
  isLoading = false,
  onClick,
  text = "Click to Load",
  loadingText = "Loading...",
  variant = "cyber",
  size = "md",
  disabled = false,
}: CenterLoadingButtonProps) {
  const [internalLoading, setInternalLoading] = useState(false);

  const isLoadingState = isLoading || internalLoading;

  const handleClick = async () => {
    if (isLoadingState || disabled) return;

    setInternalLoading(true);

    try {
      if (onClick) {
        await onClick();
      }
    } catch (error) {
      console.error("Button action failed:", error);
    } finally {
      // Keep loading state for minimum time for better UX
      setTimeout(() => {
        setInternalLoading(false);
      }, 1000);
    }
  };

  const sizeClasses = {
    sm: "px-6 py-3 text-sm",
    md: "px-8 py-4 text-base",
    lg: "px-12 py-6 text-lg",
  };

  const variantClasses = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-600 hover:bg-gray-700 text-white",
    cyber:
      "bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] text-black hover:from-[var(--cyber-green)] hover:to-[var(--cyber-blue)]",
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center pointer-events-none">
      <div className="pointer-events-auto">
        <motion.button
          onClick={handleClick}
          disabled={isLoadingState || disabled}
          whileHover={!isLoadingState ? { scale: 1.05 } : {}}
          whileTap={!isLoadingState ? { scale: 0.95 } : {}}
          className={`
            ${sizeClasses[size]}
            ${variantClasses[variant]}
            font-semibold rounded-xl relative overflow-hidden
            transition-all duration-300 ease-out
            ${
              isLoadingState || disabled
                ? "opacity-80 cursor-not-allowed"
                : "cursor-pointer"
            }
            ${variant === "cyber" ? "border-glow shadow-cyber" : "shadow-lg"}
            flex items-center justify-center min-w-[200px]
          `}>
          {/* Background animation when loading */}
          {isLoadingState && (
            <motion.div
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-[var(--cyber-blue)]/20 via-[var(--cyber-green)]/20 to-[var(--cyber-blue)]/20"
              style={{ backgroundSize: "300% 100%" }}
            />
          )}

          {/* Button content */}
          <div className="relative z-10 flex items-center space-x-3">
            {isLoadingState ? (
              <>
                {/* Loading spinner */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="relative">
                  <Shield className="w-5 h-5" />

                  {/* Outer ring */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 border-2 border-current border-t-transparent rounded-full"
                  />
                </motion.div>

                {/* Loading text with typing animation */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center">
                  {loadingText}
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-1">
                    ...
                  </motion.span>
                </motion.span>
              </>
            ) : (
              <>
                {/* Normal state icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}>
                  {variant === "cyber" ? (
                    <Lock className="w-5 h-5" />
                  ) : (
                    <Zap className="w-5 h-5" />
                  )}
                </motion.div>

                <span>{text}</span>
              </>
            )}
          </div>

          {/* Pulse effect when loading */}
          {isLoadingState && (
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 border-2 border-current rounded-xl"
            />
          )}
        </motion.button>

        {/* Loading progress indicator */}
        {isLoadingState && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-center">
            <div className="flex justify-center space-x-2 text-xs text-[var(--text-muted)]">
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                className="flex items-center">
                <Lock className="w-3 h-3 mr-1" />
                Authenticating
              </motion.div>
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
                className="flex items-center">
                <Shield className="w-3 h-3 mr-1" />
                Securing
              </motion.div>
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
                className="flex items-center">
                <Zap className="w-3 h-3 mr-1" />
                Processing
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Background overlay when loading */}
      {isLoadingState && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[var(--dark-bg)]/50 backdrop-blur-sm -z-10"
        />
      )}
    </div>
  );
}

// Hook for managing center loading button state
export function useCenterLoadingButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const showButton = () => setIsVisible(true);
  const hideButton = () => setIsVisible(false);
  const startLoading = () => setIsLoading(true);
  const stopLoading = () => setIsLoading(false);

  return {
    isVisible,
    isLoading,
    showButton,
    hideButton,
    startLoading,
    stopLoading,
  };
}
