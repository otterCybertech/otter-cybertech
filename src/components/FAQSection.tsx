"use client";

import { FAQS } from "@/lib/constants";
import { scrollAnimationVariants } from "@/lib/useScrollAnimations";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              x: [0, i % 2 === 0 ? 100 : -100, 0],
              y: [0, i % 3 === 0 ? -80 : 80, 0],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut",
            }}
            className="absolute w-2 h-2 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-full blur-sm"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + i * 8}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-6 text-gradient"
            whileInView={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 4, repeat: Infinity }}>
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.3,
              duration: 0.6,
              ease: [0.25, 0.1, 0.25, 1],
            }}>
            Got questions? We&apos;ve got answers. Here are the most common
            questions our clients ask.
          </motion.p>
        </motion.div>

        {/* FAQ List with alternating animations */}
        <motion.div
          className="space-y-4"
          {...scrollAnimationVariants.staggerContainer}
          whileInView="animate"
          initial="initial"
          viewport={{ once: true, amount: 0.1 }}>
          {FAQS.map((faq, index) => {
            const isEven = index % 2 === 0;
            const animationVariant = isEven
              ? scrollAnimationVariants.slideInLeft
              : scrollAnimationVariants.slideInRight;

            return (
              <motion.div
                key={index}
                {...animationVariant}
                transition={{
                  delay: index * 0.15,
                  duration: 0.8,
                  ease: "easeOut",
                }}
                whileHover={{
                  scale: 1.02,
                  x: isEven ? 10 : -10,
                  transition: { duration: 0.3 },
                }}
                className="glass rounded-xl overflow-hidden hover:border-[var(--cyber-blue)]/50 transition-all duration-500 hover:shadow-lg hover:shadow-[var(--cyber-blue)]/20 relative">
                {/* Animated border gradient */}
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  animate={{
                    background: [
                      "linear-gradient(90deg, transparent, transparent)",
                      `linear-gradient(90deg, transparent, rgba(0, 245, 255, 0.2), transparent)`,
                      "linear-gradient(90deg, transparent, transparent)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                />

                {/* Question */}
                <motion.button
                  onClick={() => toggleFAQ(index)}
                  whileHover={{
                    backgroundColor: "rgba(37, 37, 70, 0.5)",
                  }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full px-6 py-4 text-left flex items-center justify-between transition-colors duration-200 relative z-10">
                  <motion.span
                    className="text-lg font-medium text-[var(--text-primary)] pr-4"
                    whileInView={{
                      opacity: [0, 1],
                      x: [isEven ? -20 : 20, 0],
                    }}
                    transition={{ delay: index * 0.1 + 0.3 }}>
                    {faq.question}
                  </motion.span>

                  <motion.div
                    animate={{
                      rotate: openIndex === index ? 180 : 0,
                      scale: openIndex === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ scale: 1.2 }}
                    className="flex-shrink-0 relative">
                    {/* Rotating background */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-[var(--cyber-blue)]/20 to-[var(--cyber-green)]/20 rounded-full blur-sm"
                    />
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 icon-primary relative z-10" />
                    ) : (
                      <Plus className="w-5 h-5 icon-primary relative z-10" />
                    )}
                  </motion.div>
                </motion.button>

                {/* Answer with enhanced animations */}
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                        rotateX: -90,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        rotateX: 0,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        rotateX: -90,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: "easeOut",
                      }}
                      className="overflow-hidden relative z-10"
                      style={{ perspective: "1000px" }}>
                      <motion.div
                        className="px-6 pb-4 border-t border-[var(--border-color)] relative"
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ delay: 0.1, duration: 0.4 }}>
                        {/* Text reveal animation */}
                        <motion.p
                          className="text-[var(--text-secondary)] pt-4 leading-relaxed"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}>
                          {faq.answer}
                        </motion.p>

                        {/* Animated accent line */}
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          exit={{ width: 0 }}
                          transition={{ delay: 0.3, duration: 0.5 }}
                          className="h-px bg-gradient-to-r from-transparent via-[var(--cyber-blue)]/50 to-transparent mt-4"
                        />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Enhanced CTA with side animations */}
        <motion.div
          {...scrollAnimationVariants.slideInUp}
          whileInView="animate"
          initial="initial"
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12">
          <motion.div
            className="glass rounded-xl p-6 relative overflow-hidden"
            whileHover={{
              borderColor: "var(--cyber-blue)",
              boxShadow: "0 20px 40px rgba(0, 245, 255, 0.15)",
              scale: 1.02,
            }}
            transition={{ duration: 0.3 }}>
            {/* Flowing background effects */}
            <motion.div
              animate={{
                x: [-100, 100],
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-transparent via-[var(--cyber-blue)]/20 to-transparent blur-xl"
            />
            <motion.div
              animate={{
                x: [100, -100],
                opacity: [0, 0.2, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatDelay: 1,
              }}
              className="absolute bottom-0 right-0 w-40 h-full bg-gradient-to-l from-transparent via-[var(--cyber-green)]/20 to-transparent blur-xl"
            />

            <motion.h3
              className="text-xl font-semibold text-[var(--text-primary)] mb-3 relative z-10"
              whileInView={{
                textShadow: [
                  "0 0 0px var(--cyber-blue)",
                  "0 0 10px var(--cyber-blue)",
                  "0 0 0px var(--cyber-blue)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}>
              Still have questions?
            </motion.h3>
            <motion.p
              className="text-[var(--text-secondary)] mb-4 relative z-10"
              {...scrollAnimationVariants.fadeInScale}
              transition={{ delay: 0.8 }}>
              Our security experts are here to help. Get personalized answers to
              your specific concerns.
            </motion.p>
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0, 245, 255, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => (window.location.href = "/contact")}
              className="bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] text-black px-6 py-3 rounded-lg font-medium transition-all duration-300 relative z-10 overflow-hidden">
              <motion.span className="relative z-10">
                Talk to an Expert
              </motion.span>

              {/* Button shine effect */}
              <motion.div
                animate={{ x: [-100, 100] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
