import { AnimatePresence, motion } from "framer-motion";
import { Lock, Shield, Zap } from "lucide-react";

interface PageTransitionProps {
  isLoading: boolean;
  loadingProgress: number;
  currentRoute?: string;
}

export function PageTransition({
  isLoading,
  loadingProgress,
  currentRoute,
}: PageTransitionProps) {
  const getRouteMessage = (route?: string) => {
    switch (route) {
      case "/about":
        return "Loading security expertise...";
      case "/services":
        return "Loading service portfolio...";
      case "/contact":
        return "Securing connection...";
      case "/stats":
        return "Loading performance data...";
      default:
        return "Securing your connection...";
    }
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-[var(--dark-bg)]/95 backdrop-blur-md z-50 flex items-center justify-center">
          {/* Animated background grid */}
          <div className="absolute inset-0 cyber-grid opacity-5" />

          {/* Floating particles */}
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  x: [0, i % 2 === 0 ? 100 : -100, 0],
                  y: [0, i % 3 === 0 ? -80 : 80, 0],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
                className="absolute w-2 h-2 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-full blur-sm"
                style={{
                  left: `${10 + i * 12}%`,
                  top: `${20 + i * 10}%`,
                }}
              />
            ))}
          </div>

          <div className="text-center relative z-10">
            {/* Main loading icon */}
            <motion.div
              animate={{
                rotate: 360,
                scale: [1, 1.1, 1],
              }}
              transition={{
                rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="w-20 h-20 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-full flex items-center justify-center mx-auto mb-8 relative">
              <Shield className="w-10 h-10 text-black" />

              {/* Outer ring */}
              <motion.div
                animate={{
                  rotate: -360,
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute inset-0 border-2 border-[var(--cyber-blue)]/50 rounded-full"
              />

              {/* Inner pulse */}
              <motion.div
                animate={{
                  scale: [0.8, 1.4, 0.8],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-2 bg-[var(--cyber-green)]/20 rounded-full"
              />
            </motion.div>

            {/* Loading text */}
            <motion.h2
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-2xl font-bold text-[var(--text-primary)] mb-2">
              Loading
            </motion.h2>

            {/* Route-specific message */}
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-[var(--text-secondary)] mb-8 flex items-center justify-center">
              <Zap className="w-4 h-4 mr-2 text-[var(--cyber-blue)]" />
              {getRouteMessage(currentRoute)}
            </motion.p>

            {/* Progress bar */}
            <div className="w-80 max-w-[90vw] mx-auto mb-6">
              <div className="flex justify-between text-xs text-[var(--text-muted)] mb-2">
                <span>Progress</span>
                <span>{Math.round(loadingProgress)}%</span>
              </div>
              <div className="h-2 bg-[var(--dark-surface)] rounded-full overflow-hidden border border-[var(--border-color)]">
                <motion.div
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] relative">
                  {/* Shimmer effect */}
                  <motion.div
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                </motion.div>
              </div>
            </div>

            {/* Loading stages */}
            <div className="flex justify-center space-x-4 text-xs text-[var(--text-muted)]">
              <motion.div
                animate={{ opacity: loadingProgress > 20 ? 1 : 0.3 }}
                className="flex items-center">
                <Lock className="w-3 h-3 mr-1" />
                Authenticating
              </motion.div>
              <motion.div
                animate={{ opacity: loadingProgress > 50 ? 1 : 0.3 }}
                className="flex items-center">
                <Shield className="w-3 h-3 mr-1" />
                Securing
              </motion.div>
              <motion.div
                animate={{ opacity: loadingProgress > 80 ? 1 : 0.3 }}
                className="flex items-center">
                <Zap className="w-3 h-3 mr-1" />
                Loading
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
