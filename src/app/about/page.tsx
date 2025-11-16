"use client";

import { Button } from "@/components/ui/Button";
import { EXPERTISE_AREAS } from "@/lib/constants";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code,
  Globe,
  Lock,
  Rocket,
  Server,
  Shield,
  Users,
} from "lucide-react";

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-gradient">About Otter CyberTech</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-4xl mx-auto">
              We&apos;re a cybersecurity-focused development team specializing in
              secure web applications, mobile solutions, and comprehensive
              security services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-[var(--dark-surface)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
                Our Mission
              </h2>
              <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
                We believe security shouldn&apos;t be an afterthought. Our mission is
                to deliver secure, scalable solutions that protect your business
                while enabling growth. Every line of code we write, every system
                we deploy, and every consultation we provide is guided by
                security-first principles.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      Security First
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm">
                      Every solution built with security as the foundation
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-[var(--cyber-green)] to-[var(--cyber-purple)] rounded-lg flex items-center justify-center">
                    <Rocket className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      Innovation
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm">
                      Cutting-edge technologies with proven methodologies
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-[var(--cyber-purple)] to-[var(--cyber-orange)] rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      Partnership
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm">
                      Collaborative approach to achieve your business goals
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative">
              <div className="glass p-8 rounded-xl">
                <h3 className="text-2xl font-bold mb-6 text-gradient">
                  Why Choose Us?
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 p-4 bg-[var(--dark-bg)]/50 rounded-lg">
                    <Code className="w-6 h-6 text-[var(--cyber-blue)]" />
                    <span className="text-sm">Clean Code</span>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-[var(--dark-bg)]/50 rounded-lg">
                    <Shield className="w-6 h-6 text-[var(--cyber-green)]" />
                    <span className="text-sm">Secure by Design</span>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-[var(--dark-bg)]/50 rounded-lg">
                    <Globe className="w-6 h-6 text-[var(--cyber-purple)]" />
                    <span className="text-sm">Scalable Solutions</span>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-[var(--dark-bg)]/50 rounded-lg">
                    <Server className="w-6 h-6 text-[var(--cyber-orange)]" />
                    <span className="text-sm">Reliable Hosting</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Our Expertise
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
              Our team excels in web and mobile application development,
              cybersecurity, and deployment solutions—providing end-to-end
              services from initial concept to secure hosting and maintenance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {EXPERTISE_AREAS.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="glass p-6 rounded-xl hover:glass-hover transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-[var(--cyber-blue)]/20 to-[var(--cyber-green)]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-[var(--cyber-blue)] rounded-full" />
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {area}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 bg-[var(--dark-surface)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Our Approach
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
              We follow industry best practices and proven methodologies to
              deliver solutions that exceed expectations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Security-Focused</h3>
              <p className="text-[var(--text-secondary)]">
                Every project starts with a comprehensive security assessment
                and threat modeling to identify potential vulnerabilities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-green)] to-[var(--cyber-purple)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Code className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Agile Development</h3>
              <p className="text-[var(--text-secondary)]">
                Iterative development process with regular security reviews and
                continuous integration to ensure quality deliverables.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-purple)] to-[var(--cyber-orange)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Affordable Pricing</h3>
              <p className="text-[var(--text-secondary)]">
                Competitive pricing without compromising on quality or security
                standards.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center">
            <div className="glass p-12 rounded-xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
                Ready to Work Together?
              </h2>
              <p className="text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
                Let&apos;s discuss how we can help secure and accelerate your digital
                transformation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<Rocket className="w-5 h-5" />}
                  onClick={() => (window.location.href = "/contact")}
                  glow={true}>
                  Start a Project
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  onClick={() => (window.location.href = "/services")}>
                  View Our Services
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
