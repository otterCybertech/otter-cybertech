"use client";

import { COMPANY_INFO } from "@/lib/constants";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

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
              <span className="text-gradient">Get In Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-4xl mx-auto">
              Ready to strengthen your cybersecurity? Let&apos;s discuss how we can
              protect your organization
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-[var(--dark-surface)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-[var(--text-muted)] text-sm mb-4">
                Sun-Fri 9am-6pm
              </p>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="text-[var(--cyber-blue)] hover:text-[var(--cyber-green)] transition-colors duration-200 font-medium">
                {COMPANY_INFO.phone}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-green)] to-[var(--cyber-purple)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-[var(--text-muted)] text-sm mb-4">
                Response within 24 hours
              </p>
              <div className="space-y-2">
                <div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-[var(--cyber-blue)] hover:text-[var(--cyber-green)] transition-colors duration-200 font-medium block">
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${COMPANY_INFO.securityEmail}`}
                    className="text-[var(--cyber-blue)] hover:text-[var(--cyber-green)] transition-colors duration-200 font-medium block">
                    {COMPANY_INFO.securityEmail}
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[var(--cyber-purple)] to-[var(--cyber-orange)] rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-[var(--text-muted)] text-sm mb-4">
                Remote & On-site Services
              </p>
              <p className="text-[var(--text-secondary)]">
                {COMPANY_INFO.address}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form & Additional Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gradient">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[var(--dark-surface)] border border-[var(--border-color)] rounded-lg focus:ring-2 focus:ring-[var(--cyber-blue)] focus:border-transparent text-white placeholder-[var(--text-muted)]"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[var(--dark-surface)] border border-[var(--border-color)] rounded-lg focus:ring-2 focus:ring-[var(--cyber-blue)] focus:border-transparent text-white placeholder-[var(--text-muted)]"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[var(--dark-surface)] border border-[var(--border-color)] rounded-lg focus:ring-2 focus:ring-[var(--cyber-blue)] focus:border-transparent text-white placeholder-[var(--text-muted)]"
                      placeholder="Your company"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[var(--dark-surface)] border border-[var(--border-color)] rounded-lg focus:ring-2 focus:ring-[var(--cyber-blue)] focus:border-transparent text-white">
                      <option value="">Select a service</option>
                      <option value="web-development">Web Development</option>
                      <option value="mobile-development">
                        Mobile Development
                      </option>
                      <option value="security-services">
                        Security Services
                      </option>
                      <option value="hosting-deployment">
                        Hosting & Deployment
                      </option>
                      <option value="consultation">General Consultation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[var(--dark-surface)] border border-[var(--border-color)] rounded-lg focus:ring-2 focus:ring-[var(--cyber-blue)] focus:border-transparent text-white placeholder-[var(--text-muted)] resize-none"
                    placeholder="Tell us about your project requirements..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 bg-[var(--cyber-blue)] text-black font-semibold text-lg rounded-lg hover:bg-[var(--cyber-green)] transition-colors duration-200 border-glow">
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </motion.button>
              </form>
            </motion.div>

            {/* Additional Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8">
              {/* Business Hours */}
              <div className="glass p-8 rounded-xl">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-xl font-semibold text-gradient">
                    Business Hours
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)]">
                      Sunday - Friday
                    </span>
                    <span className="text-[var(--text-primary)]">
                      9:00 AM - 6:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)]">
                      Saturday
                    </span>
                    <span className="text-[var(--text-primary)]">Closed</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)]">
                      Emergency Support
                    </span>
                    <span className="text-[var(--cyber-green)]">
                      24/7 Available
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="glass p-8 rounded-xl">
                <h3 className="text-xl font-semibold mb-6 text-gradient">
                  Quick Contact
                </h3>
                <div className="space-y-4">
                  <motion.a
                    href={`tel:${COMPANY_INFO.phone}`}
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-3 p-4 bg-[var(--dark-bg)]/50 rounded-lg hover:bg-[var(--dark-bg)]/70 transition-colors duration-200">
                    <Phone className="w-5 h-5 text-[var(--cyber-blue)]" />
                    <div>
                      <div className="text-[var(--text-primary)] font-medium">
                        Call Now
                      </div>
                      <div className="text-[var(--text-muted)] text-sm">
                        {COMPANY_INFO.phone}
                      </div>
                    </div>
                  </motion.a>

                  <motion.a
                    href={`mailto:${COMPANY_INFO.email}`}
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-3 p-4 bg-[var(--dark-bg)]/50 rounded-lg hover:bg-[var(--dark-bg)]/70 transition-colors duration-200">
                    <Mail className="w-5 h-5 text-[var(--cyber-green)]" />
                    <div>
                      <div className="text-[var(--text-primary)] font-medium">
                        Email Us
                      </div>
                      <div className="text-[var(--text-muted)] text-sm">
                        {COMPANY_INFO.email}
                      </div>
                    </div>
                  </motion.a>
                </div>
              </div>

              {/* Security Notice */}
              <div className="glass p-8 rounded-xl border-l-4 border-[var(--cyber-blue)]">
                <h3 className="text-lg font-semibold mb-4 text-[var(--cyber-blue)]">
                  Security Notice
                </h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  All communications are encrypted and secure. We never share
                  your information with third parties. For urgent security
                  matters, please contact our emergency line directly.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--dark-surface)]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center">
            <div className="glass p-12 rounded-xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
                Ready to Secure Your Business?
              </h2>
              <p className="text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
                Don&apos;t wait for a security breach. Contact us today for a free
                consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="inline-flex items-center justify-center px-8 py-4 bg-[var(--cyber-blue)] text-black font-semibold text-lg rounded-lg hover:bg-[var(--cyber-green)] transition-colors duration-200 border-glow">
                  Call Now
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-[var(--cyber-blue)] text-[var(--cyber-blue)] font-semibold text-lg rounded-lg hover:bg-[var(--cyber-blue)] hover:text-black transition-colors duration-200">
                  Send Email
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
