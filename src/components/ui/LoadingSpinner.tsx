import { motion } from "framer-motion";
import { Shield, Zap } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-[var(--dark-bg)]/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        {/* Animated Logo */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1, repeat: Infinity, ease: "easeInOut" },
          }}
          className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-full flex items-center justify-center mx-auto mb-6 relative">
          <Shield className="w-8 h-8 text-black" />

          {/* Pulsing ring */}
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 border-2 border-[var(--cyber-blue)] rounded-full"
          />
        </motion.div>

        {/* Loading Text */}
        <motion.h2
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-xl font-semibold text-[var(--text-primary)] mb-2">
          Loading...
        </motion.h2>

        {/* Animated Dots */}
        <div className="flex justify-center space-x-1 mb-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -10, 0],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="w-2 h-2 bg-[var(--cyber-green)] rounded-full"
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-1 bg-[var(--dark-surface)] rounded-full overflow-hidden mx-auto">
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-1/3 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)]"
          />
        </div>

        {/* Securing message */}
        <motion.p
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-sm text-[var(--text-secondary)] mt-4 flex items-center justify-center">
          <Zap className="w-4 h-4 mr-2 text-[var(--cyber-blue)]" />
          Securing your connection...
        </motion.p>
      </div>
    </div>
  );
}

// Simple loading spinner for smaller components
export function PageLoader() {
  return (
    <div className="min-h-screen bg-[var(--dark-bg)] flex items-center justify-center">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-3 border-[var(--cyber-blue)] border-t-transparent rounded-full mx-auto mb-4"
        />
        <p className="text-[var(--text-secondary)]">Loading page...</p>
      </div>
    </div>
  );
}
