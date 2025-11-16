"use client";

import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";
import { motion } from "framer-motion";
import { ArrowRight, Check, Eye, Lock, Shield, Zap } from "lucide-react";

const iconMap = {
  shield: Shield,
  lock: Lock,
  zap: Zap,
  eye: Eye,
};

export function ServicesSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 cyber-grid opacity-20" />

      {/* Floating background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-10 w-4 h-4 bg-[#00f5ff]/20 rounded-full blur-sm"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-32 right-16 w-6 h-6 bg-[#39ff14]/20 rounded-full blur-sm"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-6"
            whileInView={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              background:
                "linear-gradient(90deg, #00f5ff, #294e72, #bf00ff, #00f5ff)",
              backgroundSize: "300% 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
            Complete Development Solution
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}>
            End-to-end development services that scale with your business. From web
            applications to secure hosting, we&apos;ve got you covered.
          </motion.p>
        </motion.div>

        {/* Services Grid with alternating animations */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
          initial={{}}
          whileInView={{}}
          transition={{ staggerChildren: 0.2, delayChildren: 0.1 }}
          viewport={{ once: true, amount: 0.2 }}>
          {SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap];
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: isEven ? -100 : 100, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{
                  scale: 1.03,
                  rotateY: isEven ? 2 : -2,
                  transition: { duration: 0.3 },
                }}
                className="group perspective-1000">
                <div
                  className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-8 h-full hover:border-[#00f5ff]/50 transition-all duration-500 hover:shadow-xl hover:shadow-[#00f5ff]/20 transform-gpu glass"
                  data-hover="card">
                  {/* Service Icon & Title */}
                  <div className="flex items-start space-x-4 mb-6">
                    <motion.div
                      className="flex-shrink-0"
                      whileHover={{
                        rotate: 360,
                        scale: 1.1,
                      }}
                      transition={{ duration: 0.5 }}>
                      <div className="w-12 h-12 bg-gradient-to-r from-[#00f5ff]/20 to-[#39ff14]/20 rounded-lg flex items-center justify-center group-hover:animate-pulse-glow transition-all duration-300 relative overflow-hidden">
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                          animate={
                            isEven ? { x: [-100, 100] } : { x: [100, -100] }
                          }
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 3,
                          }}
                        />
                        <IconComponent className="w-6 h-6 text-[#00f5ff] relative z-10" />
                      </div>
                    </motion.div>
                    <div>
                      <motion.h3
                        className="text-xl font-semibold text-white mb-2"
                        whileInView={{ opacity: [0, 1], y: [20, 0] }}
                        transition={{ delay: index * 0.1 + 0.3 }}>
                        {service.title}
                      </motion.h3>
                      <motion.p
                        className="text-gray-300 text-sm"
                        whileInView={{ opacity: [0, 1], y: [15, 0] }}
                        transition={{ delay: index * 0.1 + 0.4 }}>
                        {service.description}
                      </motion.p>
                    </div>
                  </div>

                  {/* Features List */}
                  <motion.div
                    className="space-y-3 mb-6"
                    variants={{
                      initial: {},
                      animate: {
                        transition: {
                          staggerChildren: 0.1,
                          delayChildren: index * 0.2 + 0.5,
                        },
                      },
                    }}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}>
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        variants={{
                          initial: {
                            opacity: 0,
                            x: isEven ? -30 : 30,
                            scale: 0.9,
                          },
                          animate: {
                            opacity: 1,
                            x: 0,
                            scale: 1,
                          },
                        }}
                        whileHover={{ x: isEven ? 5 : -5, scale: 1.02 }}
                        className="flex items-center space-x-3 cursor-pointer">
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 180 }}
                          transition={{ duration: 0.3 }}>
                          <Check className="w-4 h-4 text-[#39ff14] flex-shrink-0" />
                        </motion.div>
                        <span className="text-gray-200 text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Learn More Link */}
                  <motion.div
                    whileHover={{ x: isEven ? 8 : -8 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-[#00f5ff] hover:text-[#39ff14] transition-colors duration-200 cursor-pointer">
                      <span className="text-sm font-medium">Learn more</span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatDelay: 2,
                        }}>
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </div>

                    {/* Floating indicator */}
                    <motion.div
                      animate={{
                        y: [0, -5, 0],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                      className="w-2 h-2 bg-gradient-to-r from-[#00f5ff] to-[#39ff14] rounded-full"
                    />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Enhanced Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16">
          <motion.div
            className="bg-gradient-to-r from-[#1a1a2e] to-[#252546] border border-[#00f5ff]/20 rounded-xl p-8 relative overflow-hidden"
            whileHover={{
              borderColor: "#00f5ff",
              boxShadow: "0 20px 40px rgba(0, 245, 255, 0.1)",
            }}
            transition={{ duration: 0.3 }}>
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#00f5ff]/5 via-transparent to-[#39ff14]/5"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <motion.h3
              className="text-2xl font-bold text-white mb-4 relative z-10"
              whileInView={{
                scale: [1, 1.05, 1],
                textShadow: [
                  "0 0 0px #00f5ff",
                  "0 0 20px #00f5ff",
                  "0 0 0px #00f5ff",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}>
              Ready to Build Your Solution?
            </motion.h3>
            <motion.p
              className="text-gray-300 mb-6 max-w-2xl mx-auto relative z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 }}>
              Get a free consultation and personalized development
              roadmap. No commitment required.
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative z-10">
              <Button size="lg" glow>
                Start Free Consultation
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
