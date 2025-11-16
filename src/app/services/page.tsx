"use client";

import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Globe,
  Lock,
  Monitor,
  Search,
  Server,
  Shield,
  Smartphone,
  Users,
} from "lucide-react";

const serviceIcons = {
  "web-development": Shield,
  "hosting-solution": Lock,
  "mobile-development": Smartphone,
  "desktop-development": Monitor,
};

const detailedServices = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Custom web solutions with security built-in from the ground up",
    icon: Globe,
    features: [
      "Custom Web Applications",
      "E-commerce Solutions",
      "Progressive Web Apps",
      "API Development",
      "Responsive Design",
      "Performance Optimization",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "AWS",
    ],
    process: [
      "Requirements Analysis & Security Assessment",
      "UI/UX Design with Security Considerations",
      "Secure Development with Code Reviews",
      "Penetration Testing & Vulnerability Assessment",
      "Deployment with Security Hardening",
      "Ongoing Monitoring & Maintenance",
    ],
  },
  {
    id: "mobile-development",
    title: "Mobile Development",
    description:
      "Secure mobile applications for iOS and Android with enterprise-grade protection",
    icon: Smartphone,
    features: [
      "Native iOS & Android Apps",
      "Cross-Platform Solutions",
      "Mobile Security Implementation",
      "App Store Optimization",
      "Push Notifications",
      "Offline Functionality",
    ],
    technologies: [
      "React Native",
      "Swift",
      "Kotlin",
      "Flutter",
      "Firebase",
      "Mobile Security",
    ],
    process: [
      "Mobile Security Strategy Planning",
      "Platform-Specific Development",
      "Security Testing & Code Obfuscation",
      "App Store Compliance & Security Review",
      "Secure Deployment & Distribution",
      "Performance Monitoring & Updates",
    ],
  },
  {
    id: "hosting-deployment",
    title: "Hosting & Deployment",
    description:
      "Secure, scalable hosting solutions with continuous monitoring and maintenance",
    icon: Server,
    features: [
      "Cloud Infrastructure Setup",
      "SSL/TLS Implementation",
      "Load Balancing",
      "Automated Backups",
      "DDoS Protection",
      "Performance Monitoring",
    ],
    technologies: [
      "AWS",
      "Azure",
      "Google Cloud",
      "Docker",
      "Kubernetes",
      "CI/CD Pipelines",
    ],
    process: [
      "Infrastructure Security Assessment",
      "Cloud Environment Configuration",
      "Security Hardening & Compliance",
      "Automated Deployment Setup",
      "Monitoring & Alerting Configuration",
      "Ongoing Security Maintenance",
    ],
  },
];

export default function Services() {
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
              <span className="text-gradient">Our Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-4xl mx-auto">
              End-to-end solutions from development to hosting, delivering
              secure applications faster and at competitive rates
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-[var(--dark-surface)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {SERVICES.map((service, index) => {
              const IconComponent =
                serviceIcons[service.id as keyof typeof serviceIcons];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center group cursor-pointer">
                  <div className="w-20 h-20 bg-gradient-to-r from-[var(--cyber-blue)]/20 to-[var(--cyber-green)]/20 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-10 h-10 text-[var(--cyber-blue)]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-[var(--cyber-blue)] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {detailedServices.map((service, index) => {
            const IconComponent = service.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`mb-32 ${
                  index !== detailedServices.length - 1
                    ? "border-b border-[var(--border-color)] pb-32"
                    : ""
                }`}>
                <div
                  className={`grid lg:grid-cols-2 gap-16 items-center ${
                    !isEven ? "lg:grid-flow-col-dense" : ""
                  }`}>
                  {/* Content */}
                  <div className={!isEven ? "lg:col-start-2" : ""}>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-xl flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-black" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gradient">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: featureIndex * 0.1,
                            duration: 0.4,
                          }}
                          viewport={{ once: true }}
                          className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-[var(--cyber-green)] flex-shrink-0" />
                          <span className="text-[var(--text-primary)]">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      size="md"
                      icon={<ArrowRight className="w-4 h-4" />}
                      onClick={() => (window.location.href = "/contact")}>
                      Get Started with {service.title}
                    </Button>
                  </div>

                  {/* Technical Details */}
                  <div className={!isEven ? "lg:col-start-1" : ""}>
                    <div className="glass p-8 rounded-xl">
                      <div className="mb-8">
                        <h3 className="text-xl font-semibold mb-4 text-[var(--cyber-blue)]">
                          Technologies We Use
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-3 py-1 bg-[var(--dark-bg)]/50 text-[var(--text-secondary)] rounded-lg text-sm border border-[var(--border-color)]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-4 text-[var(--cyber-green)]">
                          Our Process
                        </h3>
                        <div className="space-y-3">
                          {service.process.map((step, stepIndex) => (
                            <motion.div
                              key={stepIndex}
                              initial={{ opacity: 0, x: 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: stepIndex * 0.1,
                                duration: 0.4,
                              }}
                              viewport={{ once: true }}
                              className="flex items-center space-x-3">
                              <div className="w-6 h-6 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-full flex items-center justify-center text-black text-sm font-bold">
                                {stepIndex + 1}
                              </div>
                              <span className="text-[var(--text-secondary)]">
                                {step}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[var(--dark-surface)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Why Choose Otter CyberTech?
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
              We deliver secure solutions faster and at competitive rates
              without compromising on quality
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-purple)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Security First</h3>
              <p className="text-[var(--text-secondary)]">
                Every project is built with security as the foundation, not an
                afterthought. We follow industry best practices and conduct
                thorough security assessments.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-green)] to-[var(--cyber-purple)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Monitor className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Faster Delivery</h3>
              <p className="text-[var(--text-secondary)]">
                Our optimized development processes and experienced team enable
                us to deliver projects faster than market standards.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-purple)] to-[var(--cyber-orange)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Competitive Rates</h3>
              <p className="text-[var(--text-secondary)]">
                We provide enterprise-grade solutions at competitive rates
                without compromising on quality or security.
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
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
                Let&apos;s discuss your requirements and create a secure, scalable
                solution that drives your business forward.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => (window.location.href = "/contact")}
                  glow={true}>
                  Start Your Project
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => (window.location.href = "/about")}>
                  Learn About Us
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
