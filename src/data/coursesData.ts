
import { CourseProps } from '@/components/courses/CourseCard';
import { Book, Code, Database, Shield, Cpu } from 'lucide-react';

export const mockCourses: CourseProps[] = [
  {
    id: "course-1",
    title: "Web Development Fundamentals",
    description: "Learn the basics of HTML, CSS, and JavaScript to build responsive websites.",
    difficulty: "beginner",
    skillId: "se-1",
    skillName: "Web Development",
    domain: "SE",
    xpReward: 200,
    timeEstimate: "20 hours",
    modules: 8,
    instructor: "Sarah Johnson",
    onStart: () => {}
  },
  {
    id: "course-2",
    title: "Data Structures & Algorithms",
    description: "Master fundamental data structures and algorithms for efficient problem-solving.",
    difficulty: "intermediate",
    skillId: "cs-2",
    skillName: "Algorithms",
    domain: "CS",
    xpReward: 250,
    timeEstimate: "25 hours",
    modules: 10,
    instructor: "Michael Chen",
    onStart: () => {}
  },
  {
    id: "course-3",
    title: "Machine Learning Essentials",
    description: "Introduction to machine learning concepts, techniques, and practical applications.",
    difficulty: "intermediate",
    skillId: "ai-1",
    skillName: "Machine Learning",
    domain: "AI",
    xpReward: 300,
    timeEstimate: "30 hours",
    modules: 12,
    instructor: "Dr. Amelia Roberts",
    onStart: () => {}
  },
  {
    id: "course-4",
    title: "Database Design & SQL",
    description: "Learn to design efficient databases and master SQL for data manipulation.",
    difficulty: "beginner",
    skillId: "ds-1",
    skillName: "Database Management",
    domain: "DS",
    xpReward: 200,
    timeEstimate: "15 hours",
    modules: 6,
    instructor: "David Wilson",
    onStart: () => {}
  },
  {
    id: "course-5",
    title: "Cybersecurity Fundamentals",
    description: "Introduction to cybersecurity principles, threats, and protection strategies.",
    difficulty: "beginner",
    skillId: "cyber-1",
    skillName: "Security Foundations",
    domain: "Cyber",
    xpReward: 220,
    timeEstimate: "18 hours",
    modules: 7,
    instructor: "Elena Martinez",
    onStart: () => {}
  },
  {
    id: "course-6",
    title: "Advanced React Development",
    description: "Master advanced React concepts including hooks, context, and performance optimization.",
    difficulty: "advanced",
    skillId: "se-3",
    skillName: "Frontend Frameworks",
    domain: "SE",
    xpReward: 350,
    timeEstimate: "25 hours",
    modules: 10,
    instructor: "James Taylor",
    onStart: () => {}
  },
  {
    id: "course-7",
    title: "Deep Learning with Neural Networks",
    description: "Build and train neural networks for image recognition, NLP, and more.",
    difficulty: "advanced",
    skillId: "ai-2",
    skillName: "Deep Learning",
    domain: "AI",
    xpReward: 400,
    timeEstimate: "35 hours",
    modules: 12,
    instructor: "Dr. Victor Zhang",
    onStart: () => {}
  },
  {
    id: "course-8",
    title: "Network Security & Penetration Testing",
    description: "Learn to identify and exploit vulnerabilities to build more secure systems.",
    difficulty: "advanced",
    skillId: "cyber-3",
    skillName: "Penetration Testing",
    domain: "Cyber",
    xpReward: 380,
    timeEstimate: "30 hours",
    modules: 12,
    instructor: "Marcus Johnson",
    onStart: () => {}
  }
];
