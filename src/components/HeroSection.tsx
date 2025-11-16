"use client";

import { Hero3D } from "@/components/Hero3D";
import { Button } from "@/components/ui/Button";
import { COMPANY_INFO, TRUST_SIGNALS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Code, Lock, ShieldCheck, Zap } from "lucide-react";

const benefits = [
  { icon: ShieldCheck, text: "Security-first development approach" },
  { icon: Code, text: "Expert web & mobile development" },
  { icon: Zap, text: "Fast delivery with competitive rates" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Hero3D />
      </div>

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/80 via-transparent to-[#0a0a0f]/90 z-10" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-gradient">{COMPANY_INFO.tagline}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            {COMPANY_INFO.description}
          </motion.p>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="flex items-center space-x-3 bg-[#1a1a2e]/50 backdrop-blur-sm p-4 rounded-lg border border-[#2a2a4a] hover:border-[#00f5ff]/50 transition-colors duration-300">
                <benefit.icon className="w-6 h-6 text-[#00f5ff] flex-shrink-0" />
                <span className="text-gray-200 text-sm md:text-base">
                  {benefit.text}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              icon={<Lock className="w-4 h-4" />}>
              Get Your Free Security Assessment
            </Button>
            <Button size="lg" variant="outline">
              Protect My Business Today
            </Button>
          </motion.div>

          {/* Trust Signals */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="border-t border-[#2a2a4a] pt-8">
            <p className="text-sm text-gray-400 mb-4">
              Trusted by businesses worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-xs md:text-sm text-gray-500">
              {TRUST_SIGNALS.map((signal, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.5 + index * 0.1 }}
                  className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#39ff14] rounded-full animate-pulse" />
                  <span>{signal}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#00f5ff] rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-[#00f5ff] rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
