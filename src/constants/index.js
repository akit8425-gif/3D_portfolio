import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: motion,
        name: "Motion",
        type: "Animation",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: sass,
        name: "Sass",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    }
];

export const experiences = [
    {
        title: "React.js Developer",
        company_name: "lOrem Ipsum",
        icon: starbucks,
        iconBg: "#accbe1",
        date: "March  - April ",
        points: [
            "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum alias ipsum est consectetur fugiat! Tenetur ad accusamus, illo repellendus beatae suscipit, sit, cupiditate ab fugiat quae ut soluta voluptas inventore?e design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
    {
        title: "React Native Developer",
        company_name: "lorem Ipsum",
        icon: tesla,
        iconBg: "#fbc3bc",
        date: "Jan  - Feb ",
        points: [
            "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum alias ipsum est consectetur fugiat! Tenetur ad accusamus, illo repellendus beatae suscipit, sit, cupiditate ab fugiat quae ut soluta voluptas inventore?",
        ],
    },
    {
        title: "Web Developer",
        company_name: "Lorem Ipsum",
        icon: shopify,
        iconBg: "#b7e4c7",
        date: "Jan  - Jan ",
        points: [
            "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum alias ipsum est consectetur fugiat! Tenetur ad accusamus, illo repellendus beatae suscipit, sit, cupiditate ab fugiat quae ut soluta voluptas inventore?",
        ],
    },
    {
        title: "Full stack Developer",
        company_name: "Lorem Ipsum",
        icon: meta,
        iconBg: "#a2d2ff",
        date: "Jan  - feb",
        points: [
            "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum alias ipsum est consectetur fugiat! Tenetur ad accusamus, illo repellendus beatae suscipit, sit, cupiditate ab fugiat quae ut soluta voluptas inventore?",
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/YourGitHubUsername',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/YourLinkedInUsername',
    }
];

export const projects = [
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: ' Price Tracker Using ML',
        description: 'Developed a web application that tracks and notifies users of price changes for products on Amazon, helping users find the best deals.',
         
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Full Stack Uber Clone',
        description: 'A feature-rich ride-hailing web application inspired by Uber, built using the MERN stack. This project replicates real-world ride booking workflows with real-time location tracking, secure authentication, and scalable backend architecture, showcasing strong full-stack development skills.',
         
    },
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'AI WEbsite Builder',
        description: 'Designed and built a web app for making website using prompt and fully working code .',
      
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Backend Tracking Project',
        description: 'Built a backend system to track user like uber using Node.js and Express, implementing RESTful APIs for data management and real-time updates.',
         
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'Practice Projects Js',
        description: '35+ projects for different purposes to practice js and web development.',
        
    },
    
];