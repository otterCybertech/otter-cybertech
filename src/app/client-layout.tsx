"use client";

import { Footer } from "@/components/Footer";
import { MouseTracker } from "@/components/MouseTracker";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { useRouteLoader } from "@/lib/useRouteLoader";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

interface ClientLayoutProps {
  children: ReactNode;
}

export function ClientLayout({ children }: ClientLayoutProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const { isLoading, loadingProgress } = useRouteLoader();
  const pathname = usePathname();

  useEffect(() => {
    // Clean up any browser extension attributes that might cause hydration issues
    const cleanupExtensionAttributes = () => {
      const body = document.body;
      if (body) {
        // Remove common extension attributes that cause hydration errors
        const extensionAttributes = [
          "cz-shortcut-listen",
          "data-new-gr-c-s-check-loaded",
          "data-gr-ext-installed",
          "spellcheck",
        ];

        extensionAttributes.forEach((attr) => {
          if (body.hasAttribute(attr)) {
            body.removeAttribute(attr);
          }
        });
      }
    };

    // Set hydrated state and clean up extensions
    setIsHydrated(true);
    cleanupExtensionAttributes();

    // Set up a mutation observer to prevent future extension modifications
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.target === document.body
        ) {
          const attrName = mutation.attributeName;
          if (
            attrName &&
            (attrName.includes("shortcut") || attrName.includes("gr-"))
          ) {
            document.body.removeAttribute(attrName);
          }
        }
      });
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: [
        "cz-shortcut-listen",
        "data-new-gr-c-s-check-loaded",
        "data-gr-ext-installed",
      ],
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Prevent flash of unstyled content during hydration
  if (!isHydrated) {
    return (
      <div suppressHydrationWarning>
        <Navigation />
        {children}
        <Footer />
      </div>
    );
  }

  return (
    <>
      <MouseTracker />
      <Navigation />

      {/* Page transition overlay */}
      <PageTransition
        isLoading={isLoading}
        loadingProgress={loadingProgress}
        currentRoute={pathname}
      />

      {children}
      <Footer />
    </>
  );
}
