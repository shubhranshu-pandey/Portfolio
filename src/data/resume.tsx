import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, FileTextIcon } from "lucide-react";

export const DATA = {
  name: "Shubhranshu Pandey",
  initials: "SP",
  url: "https://github.com/shubhranshu-pandey",
  location: "India",
  locationLink: "https://www.google.com/maps/place/India",
  description:
    "DevOps Engineer. I love building things and helping others.",
  summary:
    "Software Engineer by profession, curious by default. I’m drawn to DevOps, reliability and automation. I enjoy learning by doing, exploring how systems work under the hood, and building things people actually find useful. A little obsessed with making things work better, even if it means spending three hours automating a five-minute task. No regrets.",
  avatarUrl: "/Photo w bg.png",
  skillGroups: [
    {
      name: "Cloud",
      skills: ["AWS", "Microsoft Azure", "EC2", "S3", "AWS Lambda", "IAM", "VPC", "Route 53", "API Gateway", "ECR", "ECS", "CloudFront", "Auto Scaling", "Serverless Architecture"],
    },
    {
      name: "CI/CD & automation",
      skills: ["CI/CD", "Azure DevOps", "Jenkins", "GitHub Actions", "Terraform", "CloudFormation", "Ansible", "Infrastructure as Code (IaC)", "DevSecOps", "SonarQube", "Git", "GitHub"],
    },
    {
      name: "Containers & networking",
      skills: ["Docker", "Docker Compose", "Kubernetes", "Nginx", "Reverse Proxy", "Load Balancing", "DNS Management"],
    },
    {
      name: "Monitoring",
      skills: ["Monitoring", "Prometheus", "Grafana", "Alertmanager", "Nagios", "CloudWatch"],
    },
    {
      name: "Programming & databases",
      skills: ["Python", "Bash", "JavaScript", "Node.js", "Express.js", "REST APIs", "React", "HTML", "CSS", "C++", "C", "Java", "PostgreSQL", "MongoDB", "SQLite"],
    },
    {
      name: "Systems & tools",
      skills: ["Linux", "Ubuntu", "VS Code", "Postman", "Jira", "ChatGPT"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
    { href: "https://drive.google.com/file/d/1M9EHL_ThSu4ViJmP3J3HLwmS4ea9mBEl/view?usp=share_link", icon: FileTextIcon, label: "CV", target: "_blank" },
  ],
  contact: {
    email: "shubhranshu2192@gmail.com",
    tel: "+91 9169238044",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/shubhranshu-pandey",
        icon: Icons.github,
        navbar: true,
        target: "_blank",
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/shubhranshu-pandey21/",
        icon: Icons.linkedin,
        navbar: true,
        target: "_blank",
      },

      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Mphasis",
      href: "https://www.mphasis.com",
      badges: ["Fulltime"],
      location: "Bengaluru, India",
      title: "Associate Software Engineer - DevOps",
      logoUrl: "/mphasislogo.png",
      start: "Nov 2026",
      end: "Present",
      description:
        "I joined Mphasis full-time in Bengaluru after my internship. My focus is on DevOps, particularly CI/CD, cloud infrastructure, and monitoring.",
    },
    {
      company: "Mphasis",
      href: "https://www.mphasis.com",
      badges: [],
      location: "Remote",
      title: "Associate Software Engineer Intern - DevOps",
      logoUrl: "/mphasislogo.png",
      start: "Dec 2025",
      end: "Apr 2026",
      description:
        "Worked as a DevOps Intern at Mphasis, gaining hands-on experience in cloud infrastructure, CI/CD automation, and containerized deployments. Built and managed CI/CD pipelines using Azure DevOps to automate build and deployment workflows, deployed applications on Azure App Service, and worked with Docker for application containerization across environments. Trained and worked on industry-standard DevOps tools including Linux, Jenkins, Git, Terraform, Nagios, and SonarQube to improve deployment efficiency, monitoring, and system reliability while collaborating with development teams in agile workflows.",
    },
  ],
  freelance: [
    {
      company: "Outlier AI",
      href: "https://outlier.ai",
      badges: [],
      location: "Remote",
      title: "Freelancer",
      logoUrl: "/outlierai.webp",
      start: "Nov 2024",
      end: "Dec 2024",
      description:
        "Assisted in training AI models by labelling, categorizing, and validating data. Contributed to improving AI accuracy through detailed analysis. Ensured high-quality data processing to enhance AI-driven decision-making.",
    },
  ],
  summerTraining: [
    {
      company: "Broadridge Financial Solutions",
      href: "https://www.broadridge.com",
      badges: [],
      location: "Remote",
      title: "DevOps Trainee",
      logoUrl: "/Broadridge.png",
      start: "June 2024",
      end: "July 2024",
      description:
        "Completed comprehensive DevOps training covering AWS cloud services, Docker containerization, CI/CD pipelines with Jenkins, infrastructure automation with Terraform, and Linux system administration. Gained hands-on experience with cloud architecture, deployment automation, and DevOps best practices.",
    },
  ],
  education: [
    {
      school: "Lovely Professional University",
      href: "https://www.lpu.in/",
      degree: "Computer Science & Engineering (CSE)",
      logoUrl: "/lpu.png",
      start: "2022",
      end: "2026",
    },

  ],
  projects: [
    {
      title: "DigiChips",
      href: "https://github.com/shubhranshu-pandey/Poker-DigiChips",
      dates: "Nov 2025",
      planned: false,
      description:
        "I built DigiChips for poker nights when nobody brings chips. Socket.IO keeps bets and balances in sync across phones. When the last player leaves, the server deletes the room from Redis.",
      technologies: ["Next.js", "TypeScript", "Express", "Socket.IO", "Redis", "Docker Compose"],
      image: "/digichips.svg",
      architecture: [
        { label: "", name: "Next.js", detail: "Players join a room and place bets." },
        { label: "Socket.IO", name: "Express server", detail: "Checks balances and broadcasts room updates." },
        { label: "Read and write room state", name: "Redis", detail: "Stores players, balances and the pot. Empty rooms are deleted." },
      ],
    },
    {
      title: "Serverless QR Code Generator",
      href: "https://github.com/shubhranshu-pandey/Serverless-QR-Code-generator",
      dates: "Jan 2025 - Apr 2025",
      planned: false,
      description:
        "Paste a URL and the browser displays a QR code. I used a Python function on AWS Lambda to generate the image and store it in S3, so there’s no web server to maintain.",
      technologies: ["Python", "AWS Lambda", "S3", "boto3", "Docker"],
      image: "/qrcodegenerator.png",
      architecture: [
        { label: "", name: "Browser", detail: "A static page collects the URL." },
        { label: "HTTP POST", name: "AWS Lambda", detail: "Python generates a QR code and returns the image URL after upload." },
        { label: "Upload image", name: "Amazon S3", detail: "The browser loads the QR image directly from S3." },
      ],
    },
    {
      title: "CipherSQLStudio",
      href: "https://github.com/shubhranshu-pandey/CipherSQLStudio",
      dates: "Mar 2025 - Apr 2025",
      planned: false,
      description:
        "I built a SQL practice app where learners can run queries, get hints and revisit past attempts. PostgreSQL runs the exercises while MongoDB stores assignments and progress.",
      technologies: ["React", "Monaco Editor", "Express", "PostgreSQL", "MongoDB Atlas", "Docker"],
      image: "/CipherSchoolSQL.png",
      architecture: [
        { label: "", name: "React + Monaco", detail: "Learners open an assignment and write SQL." },
        { label: "HTTP API", name: "Node.js + Express", detail: "Routes exercise queries and saves each attempt." },
        { label: "Execute SQL", name: "PostgreSQL", detail: "Runs practice queries." },
        { label: "Save progress", name: "MongoDB Atlas", detail: "Stores users, assignments and attempts." },
      ],
    },
    {
      title: "Self-Healing Infrastructure",
      href: undefined,
      dates: "Planned",
      planned: true,
      description:
        "I plan to run DigiChips on Kubernetes and test what happens when a container hangs or a pod disappears. I’ll measure how long recovery takes and check whether players can rejoin with their balances intact.",
      technologies: ["Kubernetes", "Docker", "Terraform", "Prometheus", "Grafana", "Alertmanager"],
      image: "/digichips-recovery.svg",
      architecture: [
        { label: "", name: "DigiChips on Kubernetes", detail: "Use Terraform to provision the environment, then deploy the app and configure health probes." },
        { label: "Simulate a failure", name: "Recovery tests", detail: "Hang a container to test liveness restarts. Delete a pod to test replacement by the Deployment." },
        { label: "Collect metrics", name: "Prometheus", detail: "Chart recovery time in Grafana and route alerts through Alertmanager." },
        { label: "Check sessions", name: "Player reconnect test", detail: "Compare balances in Redis before and after reconnecting." },
      ],
    },
  ],
} as const;
