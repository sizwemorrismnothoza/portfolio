export const profile = {
  name: "Sizwe Mnothoza",
  role: "Full Stack Developer",
  headline: "Angular · React · Node.js · TypeScript · Java",
  location: "Centurion, Gauteng, South Africa",
  currentRole: "Full Stack Developer at Falcorp Technologies",
  summary:
    "Building clean, scalable applications from Centurion — currently shipping Angular, Node.js, PostgreSQL, and AWS systems at Falcorp Technologies.",
  about: [
    "I am a reliable and motivated Full Stack Developer who enjoys working both collaboratively and independently. With hands-on experience across the entire development stack, I focus on writing clean, efficient code and building scalable, user-centered applications.",
    "I am passionate about continuously learning new technologies, refining frontend and backend skills, and sharing knowledge with others. I thrive in dynamic environments where I can help solve real-world problems through technology.",
  ],
  email: "sizwemorrismnothoza50@gmail.com",
  phone: "064 925 7264",
  phoneTel: "+27649257264",
  linkedin: "https://www.linkedin.com/in/sizwe-mnothoza-551b53127",
  github: "https://github.com/sizwemorrismnothoza",
  yearsExperience: "9+",
} as const;

export const experience = [
  {
    title: "Full Stack Developer",
    company: "Falcorp Technologies",
    period: "Feb 2025 – Present",
    location: "Bryanston, Sandton",
    points: [
      "Develop and maintain dynamic Angular interfaces with a modern TypeScript workflow.",
      "Build and optimize REST APIs with Node.js and Express for reliable backend communication.",
      "Design PostgreSQL schemas and deploy on AWS (EC2, S3, Lambda, RDS) with auth and CI/CD.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Muluma Management Consulting Group",
    period: "May 2023 – Feb 2025",
    location: "Centurion, Gauteng",
    points: [
      "Delivered full-stack web solutions for consulting clients across frontend and backend.",
      "Shipped features with React/Angular UIs and Node or Java services as required.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Basic Code",
    period: "Feb 2020 – Apr 2023",
    location: "South Africa",
    points: [
      "Built and maintained client and product web apps across the JavaScript stack.",
      "Owned UI implementation, API integration, and iterative delivery with stakeholders.",
    ],
  },
  {
    title: "Software Test Engineer",
    company: "Absa Group",
    period: "Feb 2018 – Jun 2018",
    location: "Johannesburg",
    points: [
      "Derived test scenarios from requirements and automated with Selenium.",
      "Ran regression suites, documented results, and tracked bugs in JIRA.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Reverside",
    period: "Apr 2017 – Jun 2018",
    location: "Sandton",
    points: [
      "Built with HTML/CSS/JavaScript, AngularJS, Bootstrap, Java, and Spring Boot.",
      "Worked with Hibernate and SQL, including an e-commerce application.",
    ],
  },
] as const;

export const skillGroups = [
  {
    label: "Frontend",
    items: ["Angular", "React", "Next.js", "TypeScript", "HTML5", "CSS3"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "Java", "Spring Boot", "REST APIs"],
  },
  {
    label: "Data & Cloud",
    items: ["PostgreSQL", "MongoDB", "AWS", "EC2", "S3", "Lambda", "RDS"],
  },
  {
    label: "Delivery",
    items: ["Git", "Bitbucket", "CI/CD", "Selenium", "JIRA"],
  },
] as const;

export type Project = {
  name: string;
  description: string;
  stack: string[];
  href: string;
  image: string | null;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    name: "Search 23",
    description:
      "A service-discovery platform where business owners and professionals list offerings for a monthly fee, so users can find providers faster — without the platform owning those businesses.",
    stack: ["Angular", "TypeScript"],
    href: "https://github.com/sizwemorrismnothoza/search-23",
    image: "/search23.png",
    imageAlt: "Search 23 project artwork",
  },
  {
    name: "eThute",
    description:
      "An online learning and tutoring platform that connects learners with tutors and delivers quality learning content.",
    stack: ["Angular", "TypeScript"],
    href: "https://github.com/sizwemorrismnothoza/e-Thute",
    image: "/ethute.jpg",
    imageAlt: "eThute project logo",
  },
];

export const education = [
  {
    title: "Full Stack Web Development",
    org: "HyperionDev",
    period: "2022",
    detail: "MERN stack bootcamp with mentor-guided projects.",
  },
  {
    title: "Diploma in Information Technology",
    org: "CTI Education Group",
    period: "2016 – 2017",
    detail: "Foundations in software and systems.",
  },
  {
    title: "ISTQB Software Testing",
    org: "ISTQB",
    period: "2018",
    detail: "Structured testing methods and quality assurance.",
  },
] as const;

export const certifications = [
  {
    title: "Angular: Building Large Applications",
    org: "LinkedIn Learning",
    period: "Mar 2025",
  },
  {
    title: "Angular Essential Training",
    org: "LinkedIn Learning",
    period: "Feb 2025",
  },
] as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;
