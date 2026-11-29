export interface ProjectTheme {
  hue: number;
  saturation: number;
  accent: string;
  particlePrimary: string;
  particleSecondary: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  theme: ProjectTheme;
  leftPanel: {
    header: string;
    body: string;
    buttonText: string;
    role?: string;
  };
  rightPanel: {
    visualAsset: string;
    cardStyle: string;
    previewText?: string;
  };
  features: string[];
  technologies: string[];
  liveUrl: string;
  repoUrl?: string;
}

export const showcaseData: ProjectItem[] = [
  {
    id: "002",
    slug: "travello",
    theme: {
      hue: 215,
      saturation: 52,
      accent: "#1E40AF",
      particlePrimary: "#2563EB",
      particleSecondary: "#0EA5E9"
    },
    leftPanel: {
      header: "Travello",
      body: "Built a full-stack travel platform using Django and PostgreSQL, featuring destination discovery, secure booking workflows, and an intuitive interface for travel exploration.",
      buttonText: "Explore Travello"
    },
    rightPanel: {
      visualAsset: "/assets/aistudio/trevello.webp",
      cardStyle: "elevated_white_container"
    },
    features: [
      "Interactive destination search",
      "Secure travel booking workflows",
      "PostgreSQL-powered backend architecture"
    ],
    technologies: ["Python", "Django", "PostgreSQL"],
    liveUrl: "https://travello-web.onrender.com/",
    repoUrl: "https://github.com/Madhusudan04337/travello-web.git"
  },
  {
    id: "007",
    slug: "resume-builder",
    theme: {
      hue: 258,
      saturation: 44,
      accent: "#5B21B6",
      particlePrimary: "#7C3AED",
      particleSecondary: "#A855F7"
    },
    leftPanel: {
      header: "Resume Builder",
      body: "Developed an AI-powered resume builder featuring modular sections, real-time previews, automated data extraction, and PDF generation for streamlined resume creation.",
      buttonText: "Build Resume"
    },
    rightPanel: {
      visualAsset: "/assets/aistudio/mdk-resume-ai.webp",
      cardStyle: "dynamic_3d_render"
    },
    features: [
      "Modular resume editing sections",
      "Real-time document preview",
      "AI-assisted extraction and PDF export"
    ],
    technologies: ["React", "Claude AI", "PDF export"],
    liveUrl: "https://mdk-resume-builder.netlify.app/",
    repoUrl: "https://github.com/Madhusudan04337/resume-builder.git"
  },
  {
    id: "003",
    slug: "kitchen-vision",
    theme: {
      hue: 132,
      saturation: 34,
      accent: "#1F5E3B",
      particlePrimary: "#2E7D4F",
      particleSecondary: "#74A57F"
    },
    leftPanel: {
      header: "Kitchen Vision",
      body: "Created an AI-powered culinary assistant using computer vision to identify ingredients, recommend suitable recipes, and deliver an interactive experience through Streamlit.",
      buttonText: "Analyze Ingredients"
    },
    rightPanel: {
      visualAsset: "/assets/aistudio/kitchenvision.webp",
      cardStyle: "elevated_white_container"
    },
    features: [
      "Computer vision ingredient recognition",
      "AI-powered recipe recommendations",
      "Interactive Streamlit application"
    ],
    technologies: ["Python", "Streamlit", "Computer vision"],
    liveUrl: "https://mdk-kitchen-vision.streamlit.app/",
    repoUrl: "https://github.com/Madhusudan04337/kitchen-vision.git"
  },
  {
    id: "006",
    slug: "gitlens",
    theme: {
      hue: 232,
      saturation: 46,
      accent: "#3730A3",
      particlePrimary: "#4F46E5",
      particleSecondary: "#06B6D4"
    },
    leftPanel: {
      header: "GitLens",
      body: "Built an AI-powered GitHub profile card generator using React and FastAPI, integrating developer data and Gemini AI to create personalized and responsive profile cards.",
      buttonText: "Generate Card"
    },
    rightPanel: {
      visualAsset: "/assets/aistudio/gitlens.webp",
      cardStyle: "dynamic_3d_render"
    },
    features: [
      "GitHub profile data integration",
      "AI-assisted profile card generation",
      "Responsive developer card layouts"
    ],
    technologies: ["React", "FastAPI", "Gemini AI", "GraphQL"],
    liveUrl: "https://gitlens-47p7.onrender.com/",
    repoUrl: "https://github.com/Madhusudan04337/GitLens.git"
  },
  {
    id: "004",
    slug: "ev-charge-demand",
    theme: {
      hue: 198,
      saturation: 52,
      accent: "#0369A1",
      particlePrimary: "#0284C7",
      particleSecondary: "#22D3EE"
    },
    leftPanel: {
      header: "EV Charge Demand",
      body: "Developed a predictive analytics platform for electric vehicle charging demand, combining machine learning models and interactive visualizations to explore urban infrastructure requirements.",
      buttonText: "View Analytics"
    },
    rightPanel: {
      visualAsset: "/assets/aistudio/ev-nexus-forecaster.webp",
      cardStyle: "motion_graphic_video"
    },
    features: [
      "EV charging demand visualizations",
      "Machine learning demand forecasting",
      "Urban infrastructure data insights"
    ],
    technologies: ["Python", "Machine learning", "Data visualization"],
    liveUrl: "https://evvehiclechargedemand-duf5ypvrvpkmt2muqpabcn.streamlit.app/",
    repoUrl: "https://github.com/Madhusudan04337/EV_Vehicle_Charge_Demand.git"
  },
  {
    id: "teen-cabs",
    slug: "teen-cabs",
    theme: {
      hue: 148,
      saturation: 38,
      accent: "#166534",
      particlePrimary: "#15803D",
      particleSecondary: "#D97706"
    },
    leftPanel: {
      header: "Teen Cabs – Modern Teen Mobility",
      body: "Developed a modern teen mobility platform featuring safety information, parent connectivity, interactive experiences, and responsive interfaces with engaging animations and theme support.",
      buttonText: "Visit Live Website",
      role: "Web Developer Intern"
    },
    rightPanel: {
      visualAsset: "/assets/aistudio/teen-cabs.webp",
      cardStyle: "elevated_white_container",
      previewText: "Teen Cabs Website"
    },
    features: [
      "Teen-focused mobility experience",
      "Interactive safety and parent connectivity",
      "Responsive layouts with GSAP animations"
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "GSAP"
    ],
    liveUrl: "https://teen-cabs.netlify.app/",
    repoUrl: "https://github.com/Madhusudan04337/teen-cabs.git"
  },
  {
    id: "005",
    slug: "nexila-technologies-clone",
    theme: {
      hue: 208,
      saturation: 52,
      accent: "#0369A1",
      particlePrimary: "#2563EB",
      particleSecondary: "#38BDF8"
    },
    leftPanel: {
      header: "Nexila Technologies Clone",
      body: "Recreated a corporate website with high visual accuracy, responsive layouts, and smooth scrolling interactions, demonstrating practical frontend development and interface implementation skills.",
      buttonText: "View Clone"
    },
    rightPanel: {
      visualAsset: "/assets/aistudio/nexila-technologies.webp",
      cardStyle: "dynamic_3d_render"
    },
    features: [
      "Responsive corporate website layouts",
      "High-fidelity interface recreation",
      "Smooth scrolling interactions"
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://madhusudan04337.github.io/nexila-technologies-clone/",
    repoUrl: "https://github.com/Madhusudan04337/nexila-technologies-clone.git"
  },
  {
    id: "001",
    slug: "niral-verse-2k26",
    theme: {
      hue: 26,
      saturation: 54,
      accent: "#C2410C",
      particlePrimary: "#EA580C",
      particleSecondary: "#06B6D4"
    },
    leftPanel: {
      header: "Niral-Verse 2K26",
      body: "Engineered the annual technical fest portal for Hindustan College of Arts & Science, featuring immersive digital visuals, event countdowns, and symposium registration workflows.",
      buttonText: "View Portal"
    },
    rightPanel: {
      visualAsset: "/assets/aistudio/niral-verse-2k26.webp",
      cardStyle: "dynamic_3d_render"
    },
    features: [
      "Live event countdown experience",
      "Online symposium registration workflow",
      "Immersive digital rain visuals"
    ],
    technologies: ["React", "TypeScript", "Web UI"],
    liveUrl: "https://niral-verse2k26.netlify.app/",
    repoUrl: "https://github.com/Madhusudan04337/niral-verse2k26.git"
  },
  {
    id: "000",
    slug: "mobile-banking-app",
    theme: {
      hue: 20,
      saturation: 56,
      accent: "#C2410C",
      particlePrimary: "#EA580C",
      particleSecondary: "#1E3A8A"
    },
    leftPanel: {
      header: "Mobile Banking App",
      body: "Designed a modern mobile banking experience in Figma, focusing on intuitive navigation, secure financial workflows, and clean interfaces for seamless digital banking.",
      buttonText: "Open Prototype",
      role: "UI/UX"
    },
    rightPanel: {
      visualAsset: "/assets/aistudio/bank-of-baroda-app-redesign.webp",
      cardStyle: "elevated_white_container",
      previewText: "Figma Prototype"
    },
    features: [
      "Mobile-first banking interface",
      "Secure financial task workflows",
      "Interactive Figma prototyping"
    ],
    technologies: ["Figma", "UI/UX", "Prototyping"],
    liveUrl: "https://www.figma.com/proto/7SjMbQ3jwCh7Zb8uVNfO6k/ACE_Project_Madhusudan?node-id=228-47&p=f&viewport=155%2C263%2C0.06&t=SCQ14BykKy9QqfJS-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=233%3A265&page-id=0%3A1"
  }
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return showcaseData.find((p) => p.slug === slug || p.id === slug);
}

