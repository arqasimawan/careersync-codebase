
import { InsightProps } from '@/components/insights/InsightCard';
import { ChartData } from '@/components/insights/TrendChart';

export const mockInsights: InsightProps[] = [
  {
    id: "insight-1",
    title: "The Rise of Generative AI in Enterprise Applications",
    description: "Companies are increasingly adopting generative AI technologies to automate content creation, customer support, and product design processes.",
    source: "Tech Trends Report",
    date: "2025-03-15",
    category: "Artificial Intelligence",
    url: "#",
    relevance: 9
  },
  {
    id: "insight-2",
    title: "Cybersecurity Skills Gap Widens as Threats Evolve",
    description: "The demand for skilled cybersecurity professionals continues to outpace supply as organizations face increasingly sophisticated attacks.",
    source: "Security Weekly",
    date: "2025-02-28",
    category: "Cybersecurity",
    url: "#",
    relevance: 8
  },
  {
    id: "insight-3",
    title: "Full-Stack Development Remains Most In-Demand Skill",
    description: "Employers continue to prioritize candidates with full-stack development skills, particularly those proficient in modern JavaScript frameworks.",
    source: "Developer Survey 2025",
    date: "2025-01-10",
    category: "Software Engineering",
    url: "#",
    relevance: 7
  },
  {
    id: "insight-4",
    title: "Cloud-Native Development Becomes Industry Standard",
    description: "Organizations are moving away from traditional deployment models in favor of cloud-native approaches, creating high demand for Kubernetes and containerization expertise.",
    source: "Cloud Computing Digest",
    date: "2025-03-05",
    category: "Cloud Computing",
    url: "#",
    relevance: 9
  },
  {
    id: "insight-5",
    title: "Data Engineering Surpasses Data Science in Job Growth",
    description: "As companies mature their data operations, the need for skilled data engineers to build and maintain data pipelines has overtaken demand for data scientists.",
    source: "Data Careers Report",
    date: "2025-02-20",
    category: "Data Science",
    url: "#",
    relevance: 8
  },
  {
    id: "insight-6",
    title: "Quantum Computing Skills Emerge as Future-Proof Career Path",
    description: "Tech giants are investing heavily in quantum computing capabilities, creating a small but growing job market for specialists in this field.",
    source: "Computing Frontier",
    date: "2025-03-22",
    category: "Computer Science",
    url: "#",
    relevance: 6
  }
];

export const skillDemandData: ChartData[] = [
  { name: "JavaScript", value: 78, color: "#F7DF1E" },
  { name: "Python", value: 71, color: "#3776AB" },
  { name: "SQL", value: 58, color: "#4479A1" },
  { name: "Java", value: 45, color: "#007396" },
  { name: "TypeScript", value: 44, color: "#3178C6" },
  { name: "C#", value: 32, color: "#239120" },
  { name: "Go", value: 28, color: "#00ADD8" }
];

export const domainGrowthData: ChartData[] = [
  { name: "AI & ML", value: 24.5, color: "#9C27B0" },
  { name: "Cloud Computing", value: 18.2, color: "#42A5F5" },
  { name: "Cybersecurity", value: 17.4, color: "#D32F2F" },
  { name: "DevOps", value: 15.1, color: "#7CB342" },
  { name: "Data Science", value: 14.3, color: "#FFA726" },
  { name: "Web Development", value: 10.2, color: "#26A69A" }
];

export const industryDistributionData: ChartData[] = [
  { name: "Software & Internet", value: 35, color: "#3F51B5" },
  { name: "Financial Services", value: 18, color: "#8BC34A" },
  { name: "Healthcare", value: 12, color: "#E91E63" },
  { name: "Manufacturing", value: 10, color: "#FF9800" },
  { name: "Education", value: 8, color: "#00BCD4" },
  { name: "Government", value: 7, color: "#607D8B" },
  { name: "Retail", value: 6, color: "#9C27B0" },
  { name: "Other", value: 4, color: "#795548" }
];

export const salaryByExperienceData: ChartData[] = [
  { name: "Entry Level", value: 65000, color: "#2196F3" },
  { name: "Junior (1-3 yrs)", value: 85000, color: "#4CAF50" },
  { name: "Mid-Level (4-6 yrs)", value: 120000, color: "#FFC107" },
  { name: "Senior (7-10 yrs)", value: 150000, color: "#FF5722" },
  { name: "Lead/Architect (10+ yrs)", value: 185000, color: "#9C27B0" }
];
