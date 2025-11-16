"use client";

import { FAQSection } from "@/components/FAQSection";
import { Hero3D } from "@/components/Hero3D";
import { ServicesSection } from "@/components/ServicesSection";
import { Button } from "@/components/ui/Button";
import { COMPANY_INFO } from "@/lib/constants";
import { ArrowRight, TrendingUp, Zap } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Skip to main content link */}
      {/* <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--cyber-blue)] focus:text-black focus:rounded-md focus:font-semibold focus:shadow-lg focus:border-glow">
        Skip to main content
      </a> */}

      {/* Main Content */}
      <main id="main-content" role="main">
        {/* Hero Section */}
        <section
          className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20"
          role="banner"
          aria-labelledby="hero-title">
          {/* 3D Background */}
          <div className="absolute inset-0 z-0" aria-hidden="true">
            <Hero3D />
          </div>

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[var(--dark-bg)]/80 via-transparent to-[var(--dark-bg)]/90 z-10"
            aria-hidden="true"
          />

          {/* Hero Content */}
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-32">
            <div className="text-center">
              {/* Main Headline */}
              <h1
                id="hero-title"
                className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight">
                <span className="text-gradient">{COMPANY_INFO.tagline}</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg sm:text-xl md:text-2xl text-[var(--text-secondary)] mb-12 md:mb-16 max-w-4xl mx-auto leading-relaxed">
                {COMPANY_INFO.description}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 md:mb-16">
                <Button
                  variant="cyber"
                  size="lg"
                  icon={<Zap className="w-5 h-5" />}
                  className="w-full sm:w-auto"
                  onClick={() => (window.location.href = "/services")}>
                  Explore Solutions
                </Button>

                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  className="w-full sm:w-auto"
                  glow={true}
                  onClick={() => (window.location.href = "/contact")}>
                  Get Started
                </Button>

                <Button
                  variant="neon"
                  size="lg"
                  icon={<TrendingUp className="w-5 h-5" />}
                  className="w-full sm:w-auto"
                  onClick={() => (window.location.href = "/stats")}>
                  View Our Stats
                </Button>
              </div>

              {/* Trust Signals */}
              <div className="border-t border-[var(--border-color)] pt-6 md:pt-8">
                <p className="text-sm text-[var(--text-muted)] mb-4">
                  The Security-First Development Team
                </p>
                <div className="flex flex-wrap justify-center items-center gap-x-6 md:gap-x-8 gap-y-2 text-xs md:text-sm text-[var(--text-muted)]">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[var(--cyber-green)] rounded-full animate-pulse" />
                    <span>Security-First Development</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[var(--cyber-green)] rounded-full animate-pulse" />
                    <span>Enterprise-Grade Solutions</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[var(--cyber-green)] rounded-full animate-pulse" />
                    <span>Competitive Rates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div
            className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-20"
            aria-hidden="true">
            <div className="w-6 h-10 border-2 border-[var(--cyber-blue)] rounded-full flex justify-center animate-float">
              <div className="w-1 h-3 bg-[var(--cyber-blue)] rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <ServicesSection />

        {/* FAQ Section */}
        <FAQSection />
      </main>
    </>
  );
}
