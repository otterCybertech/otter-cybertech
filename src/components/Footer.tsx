"use client";

import { COMPANY_INFO, SERVICES } from "@/lib/constants";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[var(--dark-surface)] border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <Image
                src="/otter-logo.png"
                alt="Otter CyberTech Logo"
                width={240}
                height={64}
                className="h-16 w-auto"
              />
            </div>
            <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
              {COMPANY_INFO.description}
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[var(--cyber-blue)]" />
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-[var(--text-secondary)] hover:text-[var(--cyber-blue)] transition-colors duration-200">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[var(--cyber-green)]" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[var(--text-secondary)] hover:text-[var(--cyber-green)] transition-colors duration-200">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-[var(--cyber-purple)]" />
                <span className="text-[var(--text-secondary)]">
                  {COMPANY_INFO.address}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}>
            <h3 className="text-lg font-semibold text-white mb-6">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="/services"
                    className="text-[var(--text-secondary)] hover:text-[var(--cyber-blue)] transition-colors duration-200 text-sm">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}>
            <h3 className="text-lg font-semibold text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-[var(--text-secondary)] hover:text-[var(--cyber-blue)] transition-colors duration-200 text-sm">
                  Home
                </Link>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-[var(--text-secondary)] hover:text-[var(--cyber-blue)] transition-colors duration-200 text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="text-[var(--text-secondary)] hover:text-[var(--cyber-blue)] transition-colors duration-200 text-sm">
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-[var(--text-secondary)] hover:text-[var(--cyber-blue)] transition-colors duration-200 text-sm">
                  Contact Us
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Security & Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}>
            <h3 className="text-lg font-semibold text-white mb-6">
              Security & Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/privacy-policy"
                  className="text-[var(--text-secondary)] hover:text-[var(--cyber-blue)] transition-colors duration-200 text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-of-service"
                  className="text-[var(--text-secondary)] hover:text-[var(--cyber-blue)] transition-colors duration-200 text-sm">
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/security"
                  className="text-[var(--text-secondary)] hover:text-[var(--cyber-blue)] transition-colors duration-200 text-sm">
                  Security
                </a>
              </li>
              <li>
                <span className="text-[var(--cyber-green)] text-sm font-medium">
                  Security-First Development
                </span>
              </li>
            </ul>

            {/* Emergency Contact */}
            <div className="mt-6 p-4 bg-[var(--dark-bg)]/50 rounded-lg border border-[var(--cyber-blue)]/20">
              <h4 className="text-sm font-semibold text-[var(--cyber-blue)] mb-2">
                Emergency Support
              </h4>
              <p className="text-xs text-[var(--text-muted)] mb-2">
                24/7 Security Hotline
              </p>
              <a
                href={`mailto:${COMPANY_INFO.securityEmail}`}
                className="text-[var(--cyber-green)] text-sm hover:text-[var(--cyber-blue)] transition-colors duration-200">
                {COMPANY_INFO.securityEmail}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[var(--border-color)] mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2 text-sm text-[var(--text-muted)]">
              <span>© 2025 {COMPANY_INFO.name}. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline text-[var(--cyber-blue)]">
                Securing your digital future.
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4">
              <div className="text-xs text-[var(--text-muted)]">
                Built with security in mind
              </div>
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-[var(--cyber-green)] rounded-full animate-pulse" />
                <div
                  className="w-2 h-2 bg-[var(--cyber-blue)] rounded-full animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                />
                <div
                  className="w-2 h-2 bg-[var(--cyber-purple)] rounded-full animate-pulse"
                  style={{ animationDelay: "1s" }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
