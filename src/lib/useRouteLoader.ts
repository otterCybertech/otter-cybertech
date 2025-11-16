import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function useRouteLoader() {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let progressTimer: NodeJS.Timeout;
    let loadingTimer: NodeJS.Timeout;

    const handleRouteChangeStart = () => {
      setIsLoading(true);
      setLoadingProgress(0);

      // Simulate loading progress
      progressTimer = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 90) return prev;
          return prev + Math.random() * 15;
        });
      }, 100);

      // Minimum loading time for better UX
      loadingTimer = setTimeout(() => {
        setLoadingProgress(100);
        setTimeout(() => {
          setIsLoading(false);
          setLoadingProgress(0);
        }, 200);
      }, 800);
    };

    // const handleRouteChangeComplete = () => {
    //   clearInterval(progressTimer);
    //   clearTimeout(loadingTimer);
    //   setLoadingProgress(100);
    //   setTimeout(() => {
    //     setIsLoading(false);
    //     setLoadingProgress(0);
    //   }, 200);
    // };

    // Listen for route changes
    const originalPush = router.push;
    router.push = (...args) => {
      handleRouteChangeStart();
      return originalPush.apply(router, args);
    };

    return () => {
      clearInterval(progressTimer);
      clearTimeout(loadingTimer);
    };
  }, [router]);

  // Reset loading state when pathname changes
  useEffect(() => {
    setIsLoading(false);
    setLoadingProgress(0);
  }, [pathname]);

  return { isLoading, loadingProgress };
}

export function usePageTransition() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [nextRoute, setNextRoute] = useState<string | null>(null);

  const startTransition = (route: string) => {
    setNextRoute(route);
    setIsTransitioning(true);
  };

  const completeTransition = () => {
    setIsTransitioning(false);
    setNextRoute(null);
  };

  return {
    isTransitioning,
    nextRoute,
    startTransition,
    completeTransition,
  };
}
