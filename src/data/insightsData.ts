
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
    relevance: 9,
    content: `
      <h2>The Generative AI Revolution</h2>
      <p>Generative AI is no longer just a buzzword; it's a fundamental shift in how enterprises operate. From automating mundane tasks to sparking creative innovation, the applications are limitless.</p>
      
      <h3>Key Areas of Impact</h3>
      <p>1. <strong>Content Creation:</strong> Marketing teams are leveraging AI to generate blog posts, social media copy, and ad creatives at scale.</p>
      <p>2. <strong>Customer Support:</strong> AI-powered chatbots are handling complex queries with human-like empathy and accuracy, reducing wait times significantly.</p>
      <p>3. <strong>Product Design:</strong> Designers are using generative tools to iterate on prototypes faster than ever before.</p>

      <!-- AD_PLACEHOLDER -->

      <h3>Challenges and Ethical Considerations</h3>
      <p>While the benefits are clear, organizations must navigate challenges such as data privacy, bias in AI models, and the need for upskilling the workforce to work alongside these new tools.</p>
      
      <p>As we move forward, the synergy between human ingenuity and artificial intelligence will define the next era of enterprise innovation.</p>
    `,
    imageSrc: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2600"
  },
  {
    id: "insight-2",
    title: "Cybersecurity Skills Gap Widens as Threats Evolve",
    description: "The demand for skilled cybersecurity professionals continues to outpace supply as organizations face increasingly sophisticated attacks.",
    source: "Security Weekly",
    date: "2025-02-28",
    category: "Cybersecurity",
    url: "#",
    relevance: 8,
    content: `
       <h2>A Critical Shortage</h2>
       <p>The cybersecurity landscape is more volatile than ever. Ransomware attacks, phishing schemes, and state-sponsored threats are on the rise, yet the workforce capable of defending against them is not growing fast enough.</p>

       <h3>Why the Gap Exists</h3>
       <p>Several factors contribute to this disparity:</p>
       <ul>
         <li><strong>Rapid Technological Evolution:</strong> Threats evolve faster than training programs can adapt.</li>
         <li><strong>High Burnout Rates:</strong> Security professionals face immense pressure, leading to high turnover.</li>
         <li><strong>Lack of Entry-Level Opportunities:</strong> Many roles require years of experience, creating a barrier for new entrants.</li>
       </ul>

       <!-- AD_PLACEHOLDER -->

       <h3>Bridging the Divide</h3>
       <p>To address this, the industry must focus on:</p>
       <p>- <strong>Alternative Education:</strong> Bootcamps and certifications over traditional degrees.</p>
       <p>- <strong>Automation:</strong> Using AI to handle routine monitoring, freeing up analysts for complex threats.</p>
       <p>- <strong>Diversity:</strong> Tapping into underrepresented groups to expand the talent pool.</p>
    `,
    imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2600"
  },
  {
    id: "insight-3",
    title: "Full-Stack Development Remains Most In-Demand Skill",
    description: "Employers continue to prioritize candidates with full-stack development skills, particularly those proficient in modern JavaScript frameworks.",
    source: "Developer Survey 2025",
    date: "2025-01-10",
    category: "Software Engineering",
    url: "#",
    relevance: 7,
    content: `
      <h2>The Versatile Developer</h2>
      <p>In a world where speed to market is everything, full-stack developers are the MVPs. Their ability to work on both the client-side and server-side makes them invaluable assets to any tech team.</p>

      <h3>Dominant Stacks</h3>
      <p>The MERN (MongoDB, Express, React, Node.js) stack continues to dominate, but we're seeing a rise in:</p>
      <ul>
        <li><strong>Next.js + Postgres:</strong> For server-rendered, high-performance applications.</li>
        <li><strong>T3 Stack:</strong> Focusing on type safety and developer experience.</li>
      </ul>

      <!-- AD_PLACEHOLDER -->

      <h3>What Recruiters Look For</h3>
      <p>Beyond coding skills, soft skills like communication, problem-solving, and adaptability are top priorities. The ability to understand the business logic behind the code is what separates a good developer from a great one.</p>
    `,
    imageSrc: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=2600"
  },
  {
    id: "insight-4",
    title: "Cloud-Native Development Becomes Industry Standard",
    description: "Organizations are moving away from traditional deployment models in favor of cloud-native approaches, creating high demand for Kubernetes and containerization expertise.",
    source: "Cloud Computing Digest",
    date: "2025-03-05",
    category: "Cloud Computing",
    url: "#",
    relevance: 9,
    content: `
      <h2>The Cloud-Native Era</h2>
      <p>"Cloud-native" is more than just running code in the cloud; it's about how applications are built and deployed. Microservices, containers, and immutable infrastructure are the pillars of this new standard.</p>

      <h3>Key Technologies</h3>
      <p><strong>Kubernetes:</strong> The de facto operating system of the cloud.</p>
      <p><strong>Docker:</strong> Containerization that ensures consistency across environments.</p>
      <p><strong>Serverless:</strong> Abstracting infrastructure management entirely.</p>

      <!-- AD_PLACEHOLDER -->

      <h3>Benefits for Enterprise</h3>
      <p>Scalability, resilience, and faster deployment cycles are driving this adoption. Companies that embrace cloud-native principles can innovate faster and respond to market changes with agility.</p>
    `,
    imageSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2600"
  },
  {
    id: "insight-5",
    title: "Data Engineering Surpasses Data Science in Job Growth",
    description: "As companies mature their data operations, the need for skilled data engineers to build and maintain data pipelines has overtaken demand for data scientists.",
    source: "Data Careers Report",
    date: "2025-02-20",
    category: "Data Science",
    url: "#",
    relevance: 8,
    content: `
      <h2>The Foundation of AI</h2>
      <p>You can't have advanced AI without good data. This realization has shifted the market focus from data scientists (who analyze data) to data engineers (who build the infrastructure to make data usable).</p>

      <h3>The Role of a Data Engineer</h3>
      <p>They are the plumbers of the data world, ensuring data flows correctly, safely, and efficiently from source to destination. Skills in SQL, Python, Apache Spark, and Kafka are in high demand.</p>

      <!-- AD_PLACEHOLDER -->

      <h3>Advice for Aspirants</h3>
      <p>If you're looking to break into the data field, focusing on engineering might be your best bet. It offers a structured career path, high salaries, and typically less ambiguity than data science roles.</p>
    `,
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2600"
  },
  {
    id: "insight-6",
    title: "Quantum Computing Skills Emerge as Future-Proof Career Path",
    description: "Tech giants are investing heavily in quantum computing capabilities, creating a small but growing job market for specialists in this field.",
    source: "Computing Frontier",
    date: "2025-03-22",
    category: "Computer Science",
    url: "#",
    relevance: 6,
    content: `
      <h2>The Next Big Leap</h2>
      <p>Quantum computing promises to solve problems that are currently impossible for classical computers. While still in its infancy, the field is attracting massive investment from governments and private tech giants.</p>

      <h3>Skill Requirements</h3>
      <p>This is a highly specialized field. A strong background in physics, linear algebra, and quantum mechanics is often required, alongside programming skills in languages like Q# or Python (using libraries like Qiskit).</p>

      <!-- AD_PLACEHOLDER -->

      <h3>Long-Term Outlook</h3>
      <p>For those willing to invest the time in learning these complex concepts, the payoff could be enormous. Quantum specialists will be the architects of the next revolution in computing.</p>
    `,
    imageSrc: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=2600"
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
