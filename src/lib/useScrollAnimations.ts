import { useEffect, useRef } from "react";

export const useScrollAnimations = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-animate]");

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            // const animation = element.dataset.animate;
            const delay = element.dataset.delay || "0";

            setTimeout(() => {
              element.classList.add("animate-in");
              element.classList.remove("animate-out");
            }, parseInt(delay));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    elements.forEach((element) => {
      observerRef.current?.observe(element);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return { observerRef };
};

export const scrollAnimationVariants = {
  slideInLeft: {
    initial: { opacity: 0, x: -100, scale: 0.9 },
    animate: { opacity: 1, x: 0, scale: 1 },
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
  slideInRight: {
    initial: { opacity: 0, x: 100, scale: 0.9 },
    animate: { opacity: 1, x: 0, scale: 1 },
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
  slideInUp: {
    initial: { opacity: 0, y: 60, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
  slideInDown: {
    initial: { opacity: 0, y: -60, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
  fadeInScale: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
  staggerContainer: {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  },
};
