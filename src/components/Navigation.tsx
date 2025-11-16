"use client";

import { Button } from "@/components/ui/Button";
import { COMPANY_INFO, NAVIGATION } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [pendingRoute, setPendingRoute] = useState<string>("");
  const pathname = usePathname();
  const router = useRouter();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavigation = (href: string, e: React.MouseEvent) => {
    e.preventDefault();

    if (href === pathname) return; // Don't navigate if already on the page

    setPendingRoute(href);
    setIsOpen(false); // Close mobile menu

    startTransition(() => {
      router.push(href);
    });
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-[#2a2a4a]">
      {/* Loading progress bar */}
      {isPending && (
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.8 }}
          className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)] z-10"
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavigation("/", e)}
            className="flex items-center space-x-2 group">
            <Image
              src="/otter-logo.png"
              alt="Otter CyberTech Logo"
              width={240}
              height={64}
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavigation(item.href, e)}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 relative group",
                  pathname === item.href
                    ? "text-[#00f5ff] bg-[#1a1a2e]"
                    : "text-gray-300 hover:text-[#00f5ff] hover:bg-[#1a1a2e]",
                  pendingRoute === item.href && isPending && "opacity-70"
                )}>
                {item.name}

                {/* Loading indicator for pending route */}
                {pendingRoute === item.href && isPending && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -top-1 -right-1 w-3 h-3 border border-[var(--cyber-blue)] border-t-transparent rounded-full"
                  />
                )}

                {/* Active page indicator */}
                {pathname === item.href && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--cyber-blue)] to-[var(--cyber-green)]"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            ))}
            <Button size="sm" glow icon={<Lock className="w-4 h-4" />}>
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md text-gray-400 hover:text-[#00f5ff] hover:bg-[#1a1a2e] transition-colors">
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}>
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </motion.div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#1a1a2e] border-t border-[#2a2a4a]">
            <div className="px-4 py-2 space-y-1">
              {NAVIGATION.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavigation(item.href, e)}
                    className={cn(
                      "block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 relative",
                      pathname === item.href
                        ? "text-[#00f5ff] bg-[#252546]"
                        : "text-gray-300 hover:text-[#00f5ff] hover:bg-[#252546]",
                      pendingRoute === item.href && isPending && "opacity-70"
                    )}>
                    <div className="flex items-center justify-between">
                      {item.name}

                      {/* Loading indicator for mobile */}
                      {pendingRoute === item.href && isPending && (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="w-4 h-4 border border-[var(--cyber-blue)] border-t-transparent rounded-full"
                        />
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                className="pt-4 pb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAVIGATION.length * 0.1 }}>
                <Button size="sm" glow className="w-full">
                  <Lock className="w-4 h-4 mr-2" />
                  Get Started
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
