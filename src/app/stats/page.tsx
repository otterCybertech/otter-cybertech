"use client";

import { motion } from "framer-motion";
import {
  Award,
  BarChart3,
  Clock,
  Globe,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const detailedStats = [
  {
    id: "security",
    icon: Shield,
    value: "95+",
    label: "Security Score",
    description: "Average security rating across all our projects",
    details: [
      "OWASP compliance rate: 98%",
      "Zero critical vulnerabilities",
      "Regular security audits",
      "Industry-leading encryption",
    ],
  },
  {
    id: "projects",
    icon: Award,
    value: "10+",
    label: "Projects Delivered",
    description: "Successfully completed and deployed projects",
    details: [
      "Web applications: 6+",
      "Mobile applications: 2+",
      "Security assessments: 4+",
      "Hosting deployments: 3+",
    ],
  },
  {
    id: "hosting",
    icon: Globe,
    value: "8+",
    label: "Hosting Solutions",
    description: "Different hosting configurations and deployments",
    details: [
      "Cloud platforms: AWS, GCP, Azure",
      "VPS deployments: 4+",
      "CPanel configurations: 3+",
      "CI/CD pipelines: 5+",
    ],
  },
];

const performanceMetrics = [
  { label: "Average Response Time", value: "<200ms", icon: Zap },
  { label: "Uptime Guarantee", value: "99.9%", icon: TrendingUp },
  { label: "Client Satisfaction", value: "4.9/5", icon: Users },
  { label: "Project Completion Rate", value: "98%", icon: BarChart3 },
  { label: "Security Incidents", value: "0", icon: Shield },
  { label: "Average Delivery Time", value: "2-4 weeks", icon: Clock },
];

export default function Statistics() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10" />

        {/* Floating background elements */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 6 }).map((_, i) => (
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
              className="absolute w-3 h-3 bg-gradient-to-r from-[#00f5ff] to-[#39ff14] rounded-full blur-sm"
              style={{
                left: `${10 + i * 15}%`,
                top: `${20 + i * 10}%`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <motion.span
                className="text-gradient"
                whileInView={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  background:
                    "linear-gradient(90deg, #00f5ff, #39ff14, #bf00ff, #00f5ff)",
                  backgroundSize: "300% 100%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>
                Our Performance Statistics
              </motion.span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-4xl mx-auto">
              Security at a Glance - Measurable results that demonstrate our
              commitment to excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Statistics */}
      <section className="py-20 bg-[var(--dark-surface)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {detailedStats.map((stat, index) => {
              const IconComponent = stat.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={stat.id}
                  initial={
                    isEven
                      ? { opacity: 0, x: -100, scale: 0.9 }
                      : { opacity: 0, x: 100, scale: 0.9 }
                  }
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.8,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.05,
                    rotateY: isEven ? 5 : -5,
                  }}
                  className="glass p-8 rounded-xl text-center relative overflow-hidden group">
                  {/* Animated background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[var(--cyber-blue)]/5 via-transparent to-[var(--cyber-green)]/5"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />

                  <div className="relative z-10">
                    <motion.div
                      className="w-20 h-20 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-full flex items-center justify-center mx-auto mb-6"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}>
                      <IconComponent className="w-10 h-10 text-black" />
                    </motion.div>

                    <motion.div
                      className="text-4xl md:text-5xl font-bold text-[var(--cyber-blue)] mb-3"
                      whileInView={{ scale: [0.8, 1.1, 1] }}
                      transition={{ duration: 0.6 }}>
                      {stat.value}
                    </motion.div>

                    <h3 className="text-xl font-semibold text-white mb-4">
                      {stat.label}
                    </h3>
                    <p className="text-[var(--text-secondary)] mb-6">
                      {stat.description}
                    </p>

                    <div className="space-y-2">
                      {stat.details.map((detail, detailIndex) => (
                        <motion.div
                          key={detailIndex}
                          initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: detailIndex * 0.1,
                            duration: 0.4,
                          }}
                          viewport={{ once: true }}
                          className="flex items-center justify-center space-x-2 text-sm text-[var(--text-muted)]">
                          <div className="w-1 h-1 bg-[var(--cyber-green)] rounded-full" />
                          <span>{detail}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Performance Metrics
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
              Real-time metrics that showcase our operational excellence and
              commitment to quality
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {performanceMetrics.map((metric, index) => {
              const IconComponent = metric.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={
                    isEven
                      ? { opacity: 0, x: -100, scale: 0.9 }
                      : { opacity: 0, x: 100, scale: 0.9 }
                  }
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.6,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass p-6 rounded-xl border-l-4 border-[var(--cyber-blue)] hover:border-[var(--cyber-green)] transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-[var(--cyber-blue)]/20 to-[var(--cyber-green)]/20 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-[var(--cyber-blue)]" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[var(--cyber-green)] mb-1">
                        {metric.value}
                      </div>
                      <div className="text-sm text-[var(--text-secondary)]">
                        {metric.label}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievement Timeline */}
      {/* <section className="py-20 bg-[var(--dark-surface)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Our Journey in Numbers
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
              A timeline of milestones that reflect our growth and commitment to
              security excellence
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[var(--cyber-blue)] to-[var(--cyber-green)]" />

            <div className="space-y-12">
              {[
                {
                  year: "2023",
                  achievement: "Founded with security-first mission",
                  projects: "First 25 projects",
                },
                {
                  year: "2024",
                  achievement: "Reached 95+ security score",
                  projects: "8+ projects completed",
                },
                {
                  year: "2025",
                  achievement: "10+ projects milestone",
                  projects: "8+ hosting solutions deployed",
                },
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  }`}>
                  <div
                    className={`glass p-6 rounded-xl max-w-md ${
                      index % 2 === 0 ? "mr-8" : "ml-8"
                    }`}>
                    <div className="text-2xl font-bold text-[var(--cyber-blue)] mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {milestone.achievement}
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm">
                      {milestone.projects}
                    </p>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[var(--cyber-green)] rounded-full border-4 border-[var(--dark-bg)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
            className="text-center">
            <div className="glass p-12 rounded-xl relative overflow-hidden">
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[var(--cyber-blue)]/10 via-transparent to-[var(--cyber-green)]/10"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
                  Ready to Join Our Success Story?
                </h2>
                <p className="text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
                  Let&apos;s add your project to our growing list of secure,
                  successful deployments.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center px-8 py-4 bg-[var(--cyber-blue)] text-black font-semibold text-lg rounded-lg hover:bg-[var(--cyber-green)] transition-colors duration-200 border-glow">
                    Start Your Project
                  </a>
                  <a
                    href="/services"
                    className="inline-flex items-center justify-center px-8 py-4 border-2 border-[var(--cyber-blue)] text-[var(--cyber-blue)] font-semibold text-lg rounded-lg hover:bg-[var(--cyber-blue)] hover:text-black transition-colors duration-200">
                    View Our Services
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
