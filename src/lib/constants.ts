import { FAQ, Service } from "@/types";

export const COMPANY_INFO = {
  name: "Otter CyberTech",
  tagline: "Building Secure Digital Solutions",
  description:
    "End-to-end solutions from development to hosting with security built-in.\nFaster delivery, competitive rates, comprehensive reports.",
  phone: "+977 9703474224",
  email: "info@ottercybertech.com",
  securityEmail: "security@ottercybertech.com",
  address: "Nepal",
  mission:
    "To deliver comprehensive software solutions by combining expert development with robust security practices, making advanced technology accessible to organizations of all sizes.",
  approach:
    "We work faster and more cost-effectively than market rates, selecting optimal hosting solutions (CPanel, VPS, CI/CD) while ensuring your applications remain secure with comprehensive security assessments.",
};

export const SERVICES: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    description: "Custom web applications with secure development practices",
    icon: "shield", // Shield icon for secure development
    features: [
      "React & Next.js applications",
      "Responsive design & UI/UX",
      "API development & integration",
      "Database design & optimization",
      "Progressive Web Apps (PWA)",
    ],
  },
  {
    id: "hosting-solution",
    title: "Complete Hosting Solution",
    description: "Secure deployment and hosting with ongoing maintenance",
    icon: "lock", // Lock icon for secure hosting
    features: [
      "Cloud deployment (AWS, GCP, Azure)",
      "SSL/TLS encryption",
      "Automated backups & monitoring",
      "CI/CD pipeline setup",
      "Performance optimization",
    ],
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    description: "Cross-platform mobile applications with native performance",
    icon: "zap", // Zap icon for fast mobile development
    features: [
      "React Native & Flutter apps",
      "iOS & Android development",
      "API integration & offline sync",
      "Push notifications & analytics",
      "App store deployment",
    ],
  },
  {
    id: "desktop-development",
    title: "Desktop App Development",
    description: "Cross-platform desktop applications for all operating systems",
    icon: "eye", // Eye icon for desktop monitoring
    features: [
      "Electron & Tauri applications",
      "Windows, macOS & Linux support",
      "Native system integration",
      "Auto-update mechanisms",
      "Performance optimization",
    ],
  },
];

export const STATS = [
  {
    value: "95+",
    label: "Security Score",
  },
  {
    value: "10+",
    label: "Projects Delivered",
  },
  {
    value: "8+",
    label: "Hosting Solutions",
  },
];

export const EXPERTISE_AREAS = [
  "Web and mobile application development",
  "Cybersecurity and vulnerability assessment",
  "Deployment and hosting solutions",
  "End-to-end project management",
  "Security-first development practices",
  "Cost-effective solution delivery",
];

export const FAQS: FAQ[] = [
  {
    question: "What services does Otter CyberTech provide?",
    answer:
      "We offer comprehensive software solutions including web development, mobile app development, cybersecurity services, and hosting/deployment solutions. All our services integrate security best practices from the ground up.",
  },
  {
    question: "How do you ensure security in development projects?",
    answer:
      "Security is built into every layer of our development process. We conduct regular vulnerability assessments, implement secure coding practices, and provide comprehensive security reports for all projects.",
  },
  {
    question: "What hosting solutions do you offer?",
    answer:
      "We provide various hosting options including CPanel hosting, VPS solutions, and cloud deployment with CI/CD implementation. We select the optimal solution based on your specific needs and budget.",
  },
  {
    question: "How quickly can you deliver projects?",
    answer:
      "We work faster than market rates while maintaining quality. Timeline depends on project scope, but we provide realistic estimates and keep you updated throughout the development process.",
  },
  {
    question: "Do you provide ongoing support and maintenance?",
    answer:
      "Yes, we offer comprehensive support and maintenance services including security monitoring, updates, and technical support to ensure your applications remain secure and performant.",
  },
  {
    question: "What makes your pricing competitive?",
    answer:
      "We work more cost-effectively than market rates by optimizing our development processes and leveraging the right technologies for each project, without compromising on security or quality.",
  },
];

export const TRUST_SIGNALS = [
  "Security-first development approach",
  "95+ security score across projects",
  "10+ successful project deliveries",
  "Comprehensive vulnerability assessments",
  "24/7 security monitoring available",
];

export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];
