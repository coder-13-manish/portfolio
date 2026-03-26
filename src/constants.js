import {
  FaReact, FaNodeJs, FaJava, FaGitAlt, FaHtml5, FaCss3Alt, FaDatabase
} from "react-icons/fa";
import {
  SiJavascript, SiMongodb, SiTailwindcss, SiMysql, SiPhp, SiCplusplus, SiLinux
} from "react-icons/si";

export const navLinks = [
  { id: "about", title: "ABOUT" },
  { id: "skills", title: "SKILLS" },
  { id: "education", title: "EDUCATION" },
  { id: "training", title: "TRAINING" },
  { id: "certificates", title: "CERTIFICATES" },
  { id: "projects", title: "WORK" },
  { id: "contact", title: "CONTACT" },
];

export const services = [
  {
    title: "Java Developer",
    icon: "☕",
    description: "Building robust console and enterprise applications using Core Java and OOP principles.",
  },
  {
    title: "Web Developer",
    icon: "🌐",
    description: "Creating responsive and interactive web interfaces using modern frontend technologies.",
  },
  {
    title: "Database Integrator",
    icon: "🗄️",
    description: "Connecting applications with relational databases like MySQL using JDBC.",
  },
  {
    title: "Problem Solver",
    icon: "🧩",
    description: "Passionate about Data Structures, Algorithms, and solving problems on LeetCode and HackerRank.",
  },
];

export const skills = [
  { name: "Java", icon: FaJava, color: "#ED8B00" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "SQL", icon: FaDatabase, color: "#336791" },
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "Node.js", icon: FaNodeJs, color: "#339933" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "Linux", icon: SiLinux, color: "#FCC624" },
];

export const educations = [
  {
    title: "Bachelor of Technology - CSE",
    company: "Lovely Professional University",
    date: "Aug 2023 - Present",
    description: "Pursuing B.Tech in Computer Science and Engineering. Currently holding a CGPA of 6.7. Actively learning data structures and building projects.",
    icon: "🎓",
    iconBg: "#383E56",
  },
  {
    title: "Intermediate (12th Grade)",
    company: "Notre Dame Academy, Patna",
    date: "Jul 2020 - Mar 2022",
    description: "Completed higher secondary education with 67% marks. Developed a strong foundation in science and mathematics.",
    icon: "🏫",
    iconBg: "#E6DEDD",
  },
  {
    title: "Matriculation (10th Grade)",
    company: "Notre Dame Academy, Patna",
    date: "Apr 2019 - Jun 2020",
    description: "Completed secondary education with 77% marks.",
    icon: "🏫",
    iconBg: "#383E56",
  },
];

export const trainings = [
  {
    title: "Java Bootcamp Training",
    company: "LPU",
    date: "Jun 2025 - Aug 2025",
    description: "Learned Core Java fundamentals, Object-Oriented Programming, and Data Structures (Arrays, Collections). Employed JDBC to connect Java with MySQL.",
    icon: "💻",
    iconBg: "#E6DEDD",
  },
];

export const certificates = [
  {
    title: "Interpersonal Communication for Engineering Leader",
    issuer: "Coursera",
    date: "May 2025",
    link: "https://drive.google.com/file/d/1xoXIlkVn8jm0foL2F8CSQl9hbGV22fKq/view?usp=sharing",
  },
  {
    title: "C Programming Comprehensive Training Bundle",
    issuer: "Infosys",
    date: "Feb 2024",
    link: "https://drive.google.com/file/d/1tMEiCxBsVDbrwskzR2CVjzJDeXV3lHYq/view?usp=sharing",
  },
  {
    title: "Responsive Web Design",
    issuer: "FreeCodeCamp",
    date: "Nov 2023",
    link: "https://drive.google.com/file/d/14q2IW7S-uSln2AblHVohUhawUDnH-68B/view?usp=sharing",
  },
];

export const projects = [
  {
    name: "Train Ticket Booking System",
    description: "Developed a responsive booking system featuring user input validation, dynamic seat availability, and smooth interactions.",
    tags: [
      { name: "java", color: "#ED8B00" },
      { name: "react", color: "#61DAFB" },
      { name: "css", color: "#1572B6" },
    ],
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&h=400&fit=crop",
    source_code_link: "https://github.com/coder-13-manish/RailwayBooking-Springboot",
    live_link: "#",
  },
  {
    name: "Smart Contact Manager",
    description: "Constructed a console-based management system using OOPs principles for adding, deleting, and updating contact details cleanly.",
    tags: [
      { name: "java", color: "#ED8B00" },
      { name: "tailwind", color: "#06B6D4" },
      { name: "javascript", color: "#F7DF1E" },
    ],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    source_code_link: "https://github.com/coder-13-manish/webD1",
    live_link: "#",
  },
  {
    name: "Life Insurance Website",
    description: "An interactive website integrating 3D visualizations, AR/VR experiences, and responsive design for engaging policy presentation.",
    tags: [
      { name: "html", color: "#E34F26" },
      { name: "javascript", color: "#F7DF1E" },
      { name: "php", color: "#777BB4" },
    ],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    source_code_link: "https://github.com/coder-13-manish/FullStackProject",
    live_link: "#",
  },
];

export const socialLinks = {
  github: "https://github.com/coder-13-manish",
  linkedin: "https://linkedin.com/in/manish-kumar1221",
  email: "manishrajput9211a.m@gmail.com",
};
