"use client";

import {
  CenterLoadingButton,
  useCenterLoadingButton,
} from "@/components/ui/CenterLoadingButton";
import { useState } from "react";

export default function LoadingButtonDemo() {
  const [showButton, setShowButton] = useState(true);
  const { isLoading, startLoading, stopLoading } = useCenterLoadingButton();

  const handleLoadAction = async () => {
    // Simulate an API call or loading operation
    console.log("Starting load action...");

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log("Load action completed!");
  };

  const handleToggleButton = () => {
    setShowButton(!showButton);
  };

  return (
    <div className="min-h-screen bg-[var(--dark-bg)] pt-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-4">
            Center Loading Button Demo
          </h1>
          <p className="text-[var(--text-secondary)]">
            Click the button below to see the loading animation
          </p>
        </div>

        {/* Demo Controls */}
        <div className="bg-[var(--dark-surface)] rounded-lg p-6 mb-8 border border-[var(--border-color)]">
          <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4">
            Demo Controls
          </h2>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleToggleButton}
              className="px-4 py-2 bg-[var(--cyber-blue)] text-black rounded-md font-medium hover:bg-[var(--cyber-green)] transition-colors">
              {showButton ? "Hide Button" : "Show Button"}
            </button>
            <button
              onClick={startLoading}
              className="px-4 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 transition-colors">
              Start Loading
            </button>
            <button
              onClick={stopLoading}
              className="px-4 py-2 bg-red-600 text-white rounded-md font-medium hover:bg-red-700 transition-colors">
              Stop Loading
            </button>
          </div>
        </div>

        {/* Button Examples */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[var(--dark-surface)] rounded-lg p-6 border border-[var(--border-color)]">
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
              Cyber Variant (Default)
            </h3>
            <p className="text-[var(--text-secondary)] text-sm">
              Cybersecurity-themed button with cyber blue/green gradient
            </p>
          </div>

          <div className="bg-[var(--dark-surface)] rounded-lg p-6 border border-[var(--border-color)]">
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
              Features
            </h3>
            <ul className="text-[var(--text-secondary)] text-sm space-y-2">
              <li>• Centered positioning</li>
              <li>• Loading animations</li>
              <li>• Progress indicators</li>
              <li>• Backdrop blur</li>
              <li>• Custom variants</li>
            </ul>
          </div>

          <div className="bg-[var(--dark-surface)] rounded-lg p-6 border border-[var(--border-color)]">
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
              Usage
            </h3>
            <p className="text-[var(--text-secondary)] text-sm">
              Perfect for form submissions, API calls, or any async operations
              that need user feedback
            </p>
          </div>
        </div>

        {/* Code Example */}
        <div className="mt-8 bg-[var(--dark-surface)] rounded-lg p-6 border border-[var(--border-color)]">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
            Usage Example
          </h3>
          <pre className="bg-black/50 rounded-md p-4 text-sm text-[var(--text-secondary)] overflow-x-auto">
            <code>{`import { CenterLoadingButton } from "@/components/ui/CenterLoadingButton";

<CenterLoadingButton
  text="Start Security Scan"
  loadingText="Scanning..."
  variant="cyber"
  size="lg"
  onClick={handleSecurityScan}
/>`}</code>
          </pre>
        </div>
      </div>

      {/* The actual center loading button */}
      {showButton && (
        <CenterLoadingButton
          text="Start Security Scan"
          loadingText="Securing..."
          variant="cyber"
          size="lg"
          isLoading={isLoading}
          onClick={handleLoadAction}
        />
      )}
    </div>
  );
}
