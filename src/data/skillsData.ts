
export interface SkillData {
  id: string;
  title: string;
  description: string;
  domain: string;
  status: 'locked' | 'unlocked' | 'completed';
  level: number;
  xp: number;
  position: { x: number; y: number };
}

// Skills are defined by domain and organized in a tree structure with levels
export const domainSkills: Record<string, SkillData[]> = {
  "SE": [
    {
      id: "se-1",
      title: "Programming Fundamentals",
      description: "Master the basics of programming including variables, data types, and control structures.",
      domain: "SE",
      status: "completed",
      level: 1,
      xp: 100,
      position: { x: 150, y: 100 }
    },
    {
      id: "se-2",
      title: "Data Structures",
      description: "Learn about arrays, linked lists, stacks, queues, and trees.",
      domain: "SE",
      status: "completed",
      level: 2,
      xp: 150,
      position: { x: 150, y: 200 }
    },
    {
      id: "se-3",
      title: "Object-Oriented Programming",
      description: "Understand classes, objects, inheritance, polymorphism, and abstraction.",
      domain: "SE",
      status: "unlocked",
      level: 3,
      xp: 200,
      position: { x: 150, y: 300 }
    },
    {
      id: "se-4",
      title: "Software Design Patterns",
      description: "Learn common design patterns like Singleton, Factory, Observer, and MVC.",
      domain: "SE",
      status: "locked",
      level: 4,
      xp: 250,
      position: { x: 150, y: 400 }
    },
    {
      id: "se-5",
      title: "System Architecture",
      description: "Design and implement large-scale software systems with multiple components.",
      domain: "SE",
      status: "locked",
      level: 5,
      xp: 300,
      position: { x: 150, y: 500 }
    }
  ],
  "CS": [
    {
      id: "cs-1",
      title: "Computer Organization",
      description: "Learn about computer hardware, CPU architecture, and memory systems.",
      domain: "CS",
      status: "completed",
      level: 1,
      xp: 100,
      position: { x: 350, y: 100 }
    },
    {
      id: "cs-2",
      title: "Algorithms",
      description: "Study sorting, searching, and graph algorithms along with complexity analysis.",
      domain: "CS",
      status: "unlocked",
      level: 2,
      xp: 150,
      position: { x: 350, y: 200 }
    },
    {
      id: "cs-3",
      title: "Operating Systems",
      description: "Understand process management, memory management, file systems, and concurrency.",
      domain: "CS",
      status: "locked",
      level: 3,
      xp: 200,
      position: { x: 350, y: 300 }
    },
    {
      id: "cs-4",
      title: "Distributed Systems",
      description: "Learn about distributed computing, consensus protocols, and fault tolerance.",
      domain: "CS",
      status: "locked",
      level: 4,
      xp: 250,
      position: { x: 350, y: 400 }
    }
  ],
  "AI": [
    {
      id: "ai-1",
      title: "Machine Learning Basics",
      description: "Understand fundamental ML concepts, algorithms, and evaluation metrics.",
      domain: "AI",
      status: "unlocked",
      level: 1,
      xp: 100,
      position: { x: 550, y: 100 }
    },
    {
      id: "ai-2",
      title: "Deep Learning",
      description: "Master neural networks, CNNs, RNNs, and transformer architectures.",
      domain: "AI",
      status: "locked",
      level: 2,
      xp: 150,
      position: { x: 550, y: 200 }
    },
    {
      id: "ai-3",
      title: "Natural Language Processing",
      description: "Learn text processing, sentiment analysis, and language generation.",
      domain: "AI",
      status: "locked",
      level: 3,
      xp: 200,
      position: { x: 550, y: 300 }
    }
  ],
  "DS": [
    {
      id: "ds-1",
      title: "Statistics Fundamentals",
      description: "Learn probability, distributions, hypothesis testing, and regression.",
      domain: "DS",
      status: "completed",
      level: 1,
      xp: 100,
      position: { x: 750, y: 100 }
    },
    {
      id: "ds-2",
      title: "Data Preprocessing",
      description: "Master data cleaning, transformation, normalization, and feature engineering.",
      domain: "DS",
      status: "unlocked",
      level: 2,
      xp: 150,
      position: { x: 750, y: 200 }
    },
    {
      id: "ds-3",
      title: "Data Visualization",
      description: "Create effective visualizations to communicate data insights.",
      domain: "DS",
      status: "locked",
      level: 3,
      xp: 200,
      position: { x: 750, y: 300 }
    },
    {
      id: "ds-4",
      title: "Big Data Technologies",
      description: "Learn Hadoop, Spark, and distributed data processing frameworks.",
      domain: "DS",
      status: "locked",
      level: 4,
      xp: 250,
      position: { x: 750, y: 400 }
    }
  ],
  "Cyber": [
    {
      id: "cyber-1",
      title: "Network Security",
      description: "Understand network protocols, firewalls, and intrusion detection systems.",
      domain: "Cyber",
      status: "unlocked",
      level: 1,
      xp: 100,
      position: { x: 950, y: 100 }
    },
    {
      id: "cyber-2",
      title: "Cryptography",
      description: "Learn encryption, decryption, digital signatures, and secure communication.",
      domain: "Cyber",
      status: "locked",
      level: 2,
      xp: 150,
      position: { x: 950, y: 200 }
    },
    {
      id: "cyber-3",
      title: "Application Security",
      description: "Master secure coding practices, vulnerability assessment, and penetration testing.",
      domain: "Cyber",
      status: "locked",
      level: 3,
      xp: 200,
      position: { x: 950, y: 300 }
    }
  ]
};
