import googleAiLabImg from "../assets/achievements/1.webp";
import buildWithAiImg from "../assets/achievements/2.webp";
import researchPaperImg from "../assets/achievements/3.webp";
import researchPaperCert from "../assets/achievements/3c.webp";
import promptWarsVolunteerImg from "../assets/achievements/v1.webp";
import promptWarsSwagImg from "../assets/achievements/v3.png";
import promptWarsKitImg from "../assets/achievements/v4.png";
import symposiumImg1 from "../assets/symposyms/1.webp";
import symposiumImg2 from "../assets/symposyms/2.webp";
import symposiumImg3 from "../assets/symposyms/3.webp";
import symposiumImg4 from "../assets/symposyms/4.webp";
import symposiumImg5 from "../assets/symposyms/5.webp";
import symposiumImg6 from "../assets/symposyms/6.webp";
import symposiumImg7 from "../assets/symposyms/7.webp";

export interface AchievementSlide {
  project_id: string;
  slug: string;
  short_title: string;
  type?: "swiper";
  category: string;
  left_panel: {
    header: string;
    body: string;
    highlights: string[];
    organizer: string;
    location: string;
    button_text?: string;
    link?: string;
    status_label?: string;
  };
  right_panel?: {
    visual_asset: string;
    card_style: string;
    stack_asset?: string;
    stack_object_position?: string;
  };
  preview_asset?: string;
}

export interface AchievementSphereItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  objectPosition?: "center" | "top";
}

export const achievementsData = [
  {
    id: "gfg_dsa",
    value: 270,
    prefix: "",
    suffix: "+",
    label: "Algorithmic Challenges Conquered",
  },
  {
    id: "google_badges",
    value: 27,
    prefix: "",
    suffix: "",
    label: "Google Skills Badges",
  },
  {
    id: "gfg_streak",
    value: 77,
    prefix: "",
    suffix: " Days",
    label: "Continuous Active Coding Streak",
  },
];

export const achievementsCarouselData: AchievementSlide[] = [
  {
    project_id: "00b",
    slug: "research-paper-bicet-2026",
    short_title: "BICET 2026 Research Paper",
    category: "Research & Publication",
    left_panel: {
      header: "Research Paper Presentation – BICET 2026",
      body: "Presented my first survey paper, \"The Evolution of Machine Learning in Diabetes Mellitus,\" exploring how machine learning advances diabetes prediction and clinical management.",
      highlights: [
        "First academic survey paper presentation",
        "Focused on ML-driven diabetes prediction",
        "Presented at the BICET 2026 conference"
      ],
      organizer: "Bharath College of Science & Management",
      location: "Thanjavur",
      button_text: "View Certificate",
      link: researchPaperCert
    },
    right_panel: {
      visual_asset: researchPaperImg,
      card_style: "dynamic_3d_render"
    }
  },
  {
    project_id: "00a",
    slug: "build-with-ai-bootcamp",
    short_title: "Build with AI Bootcamp",
    category: "Developer Bootcamp",
    left_panel: {
      header: "Build with AI Bootcamp",
      body: "Attended the Build with AI Bootcamp by Hack2Skill and Google for Developers, exploring Antigravity and building a Sales Report project with real-time data integration.",
      highlights: [
        "Hands-on exploration of Antigravity",
        "Built a live Sales Report project",
        "Implemented real-time data integration"
      ],
      organizer: "Hack2Skill & Google for Developers",
      location: "RIT, Chennai",
      status_label: "Bootcamp Completed"
    },
    right_panel: {
      visual_asset: buildWithAiImg,
      card_style: "dynamic_3d_render"
    }
  },
  {
    project_id: "000",
    slug: "google-cloud-ai-labs-series",
    short_title: "Google Cloud AI Labs",
    category: "Cloud & AI Workshop",
    left_panel: {
      header: "Google Cloud AI Labs Series",
      body: "Participated in the Gen AI Exchange by Google Cloud and Hack2Skill, gaining hands-on experience with Cloud SQL, MCP Toolbox, and building AI agents using Google's ADK.",
      highlights: [
        "Hands-on labs with Cloud SQL & MCP Toolbox",
        "Built an AI agent using Google's ADK",
        "Completed Gen AI Exchange developer tracks"
      ],
      organizer: "Google Cloud & Hack2Skill",
      location: "Chennai",
      button_text: "View Learning Badge",
      link: "https://developers.google.com/profile/badges/recognitions/learnings?hl=en"
    },
    right_panel: {
      visual_asset: googleAiLabImg,
      card_style: "dynamic_3d_render"
    }
  },
  {
    project_id: "prompt-wars-volunteer",
    slug: "prompt-wars-hackathon-volunteer",
    short_title: "Prompt Wars Volunteer",
    category: "Community & Volunteering",
    left_panel: {
      header: "Prompt Wars Hackathon – Volunteer",
      body: "Volunteered at the Prompt Wars Hackathon alongside Google Developer Groups (GDG) and Hack2Skill teams to support event operations, participant check-ins, and coordination.",
      highlights: [
        "Supported live hackathon event operations",
        "Managed participant check-ins and flow",
        "Collaborated with GDG & Hack2Skill teams"
      ],
      organizer: "GDG & Hack2Skill",
      location: "Chennai",
      status_label: "Community Volunteer"
    },
    right_panel: {
      visual_asset: promptWarsVolunteerImg,
      card_style: "dynamic_3d_render",
      stack_object_position: "50% 18%"
    }
  },
  {
    project_id: "swiper-slide",
    slug: "symposium-victories",
    short_title: "Symposium Victories",
    type: "swiper",
    category: "Competitive Milestone",
    left_panel: {
      header: "Symposium Victories",
      body: "Achieved 12 winnings across 9 technical symposiums and coding competitions, with every milestone documented and professionally verified.",
      highlights: [
        "9 technical symposiums participated",
        "12 verified competition winnings",
        "Consistent coding & tech event excellence"
      ],
      organizer: "Inter-Collegiate Symposiums",
      location: "Across Chennai",
      button_text: "View LinkedIn Post",
      link: "https://www.linkedin.com/in/madhusudan-chennai/details/featured/"
    },
    right_panel: {
      visual_asset: symposiumImg7,
      card_style: "dynamic_3d_render",
      stack_asset: symposiumImg7
    },
    preview_asset: symposiumImg1
  }
];

export const achievementSphereItems: AchievementSphereItem[] = [
  { id: "sphere-0", slug: "research-paper-bicet-2026", title: "BICET 2026 Research Paper", category: "Research & Publication", image: researchPaperImg },
  { id: "sphere-1", slug: "symposium-victories", title: "Symposium Victories", category: "Competitive Milestone", image: symposiumImg1 },
  { id: "sphere-2", slug: "google-cloud-ai-labs-series", title: "Google Cloud AI Labs", category: "Cloud & AI Workshop", image: googleAiLabImg },
  { id: "sphere-3", slug: "prompt-wars-hackathon-volunteer", title: "Prompt Wars Volunteer", category: "Community & Volunteering", image: promptWarsVolunteerImg, objectPosition: "top" },
  { id: "sphere-4", slug: "build-with-ai-bootcamp", title: "Build with AI Bootcamp", category: "Developer Bootcamp", image: buildWithAiImg },
  { id: "sphere-5", slug: "symposium-victories", title: "Symposium Victories", category: "Competitive Milestone", image: symposiumImg2 },
  { id: "sphere-6", slug: "research-paper-bicet-2026", title: "BICET 2026 Research Paper", category: "Research & Publication", image: researchPaperCert },
  { id: "sphere-7", slug: "prompt-wars-hackathon-volunteer", title: "Prompt Wars Volunteer", category: "Community & Volunteering", image: promptWarsSwagImg },
  { id: "sphere-8", slug: "symposium-victories", title: "Symposium Victories", category: "Competitive Milestone", image: symposiumImg3 },
  { id: "sphere-9", slug: "google-cloud-ai-labs-series", title: "Google Cloud AI Labs", category: "Cloud & AI Workshop", image: googleAiLabImg },
  { id: "sphere-10", slug: "symposium-victories", title: "Symposium Victories", category: "Competitive Milestone", image: symposiumImg4 },
  { id: "sphere-11", slug: "build-with-ai-bootcamp", title: "Build with AI Bootcamp", category: "Developer Bootcamp", image: buildWithAiImg },
  { id: "sphere-12", slug: "prompt-wars-hackathon-volunteer", title: "Prompt Wars Volunteer", category: "Community & Volunteering", image: promptWarsKitImg },
  { id: "sphere-13", slug: "symposium-victories", title: "Symposium Victories", category: "Competitive Milestone", image: symposiumImg5 },
  { id: "sphere-14", slug: "research-paper-bicet-2026", title: "BICET 2026 Research Paper", category: "Research & Publication", image: researchPaperImg },
  { id: "sphere-15", slug: "symposium-victories", title: "Symposium Victories", category: "Competitive Milestone", image: symposiumImg6 },
  { id: "sphere-16", slug: "google-cloud-ai-labs-series", title: "Google Cloud AI Labs", category: "Cloud & AI Workshop", image: googleAiLabImg },
  { id: "sphere-17", slug: "prompt-wars-hackathon-volunteer", title: "Prompt Wars Volunteer", category: "Community & Volunteering", image: promptWarsVolunteerImg, objectPosition: "top" },
  { id: "sphere-18", slug: "build-with-ai-bootcamp", title: "Build with AI Bootcamp", category: "Developer Bootcamp", image: buildWithAiImg },
  { id: "sphere-19", slug: "symposium-victories", title: "Symposium Victories", category: "Competitive Milestone", image: symposiumImg7 },
  { id: "sphere-20", slug: "research-paper-bicet-2026", title: "BICET 2026 Research Paper", category: "Research & Publication", image: researchPaperCert },
];

export function getAchievementBySlug(slug: string): AchievementSlide | undefined {
  return achievementsCarouselData.find((item) => item.slug === slug || item.project_id === slug);
}
