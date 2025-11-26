import {
  Briefcase,
  Github,
  Globe,
  Linkedin,
  Mail,
  Map,
  MapPinned,
  Phone,
} from "lucide-react";
export const ResumeData = [
  {
    section: "basicInfo",
    label: "Basic Info",
    data: {
      fullName: "Helal Uddin",
      designation: "Full Stack Developer(MERN)",

      subject: "BSc in CCE,IIUC-Chattagram",
      email: "ahmedhelaluddin0330@gmail.com",
      emailUrl: "ahmedhelaluddin0330@gmail.com",
      phone: "+8801851121341",
      portfolio:"Portfolio",
      nationality: "Bangladesh",
      Github: "Github",
      portfolioUrl:"https://helaluddincoder.netlify.app/",
      GithhubUrl: "https://github.com/helaluddin-swe ",
      linkedin: "helaluddin-swe",
      linkedinUrl: " https://www.linkedin.com/in/helaluddin-swe/",

      icon: [Mail, Phone, Linkedin, Github,Map,Globe],
    },
  },

  {
    section: "work",
    label: "Work Experience",
    experiences: [
      {
        company: "W3Eden Inc",
        designation: "Software Development Intern",
        duration: "November 2024 - April 2025",
        learn: [
          "Designed a responsive web application using React, Next.js, and Express.js and gather hands on experience with MERN stack.",
          "Maintained website SEO and increased user engagement by 20% when i waw working for search enginer optimization.",
          "Collaborated with the backend and frontend  team to implement RESTful APIs.Also,connected with the bug fixing team for solving bug error on code",
          "Rate limiting with redis and also used serverless database of upstash",
          "Implemented Authentication using JWT or json wen token and generate strong password with bcryptjs and hashed password for advanced security.",
          "Participated in code reviews and debugging sessions when completing project and ready to deployment or client handling.",
          "Deployed the application on various cloud platform like render,netlify,Azure and AWS.",
        ],
      },
      {
        company: "Upwork",
        designation: "Full Stack Developer(Remote)",
        duration: "May 2025 - Present",
        learn: [
          "Developed scalable web apps.",
          "Improved page performance by 30%.",
          "Led frontend UI improvements.",
        ],
      },
    ],
  },

  {
    section: "education",
    label: "Education",
    list: [
      {
        institute: "International Islamic University,Chattagram (IIUC)",
        degree: "B.Sc in Computer & Communication Engineering",
        cgpa: 3.2,
        outof: 4.0,
        year: "2020 - 2024",
        Research:
          "Masked and Unmasked Face Recognition using Deep Learning(Published-25) ",
      },
    ],
  },
  {
    section: "project",
    label: "PROJECT",
    list: [
      {
        name: "InterviewPrep with AI",
        learn: [
          "Built a full-stack AI-powered interview preparation platform using React, Node.js, Express, and MongoDB.",
          "Implemented MVC architecture with RESTful APIs (POST, GET, DELETE, PUT) including session handling.",
          "Designed an interactive React dashboard for a dynamic and engaging user experience.",
        ],
      },

      {
        name: "Full Stack Resume Builder",
        learn: [
          "Developed a resume-building application with React (frontend), Node.js/Express (backend), and MongoDB.",
          "Enabled users to create, edit, and download professional resumes.",
          "Implemented real-time form handling with a clean and intuitive UI.",
        ],
      },

      {
        name: "Full Stack Hotel Booking App",
        learn: [
          "Created a responsive hotel booking platform with complete CRUD functionality.",
          "Integrated secure backend APIs for booking management and user session control.",
          "Managed real-time data handling for availability, bookings, and user actions.",
        ],
      },

      {
        name: "Full Stack Real Estate App",
        learn: [
          "Developed a property listing and management system using React, Node.js, Express, and MongoDB.(MERN)",
          "Implemented search, filtering, and map-based property visualization.And different property with details and location based .",
          "Built backend APIs for property CRUD with RESTful operations and user interactions. wher user can upload their property for listing and communicat real time",
        ],
      },

    
      {
        name: "Full Stack Notes Taking App",
        learn: [
          "Created a task management application using React and Node.js.",
          "Implemented full CRUD operations with secure user authentication.Using bcryptjs and jwt for security",
          "Implementing REST API,user can delete ,update,and new notes also details notes",
          "Using DaisyUI and react-hot-toast,when user delete a notes its show toast and rate limit  ",
          
        ],
      },
        {
        name: "Full Stack Airbnb Clone",
        learn: [
          "Engineered an Airbnb-like platform with MVC architecture using Node.js, Express.js, and MongoDB.",
          "Developed product CRUD, wishlist/favorites, and subscription features.A restfull api and user authentication with json web token and bcryptjs for password hashed",
          "Implemented dynamic image upload and storage handling.And property owner can upload their property ,delete ,update for user interaction",
        ],
      },

      {
        name: "Full Stack Portfolio Web App",
        learn: [
          "Built a personal portfolio showcasing projects, skills, and contact details using React and Express.",
          "Integrated smooth animations and dynamic routing.",
          "Implemented a secure backend API for the contact form.",
        ],
      },

      {
        name: "Full Stack Todo App",
        learn: [
          "Created a task management application using React and Node.js.",
          "Implemented full CRUD operations with secure user authentication.",
          "Optimized the app for responsiveness and high performance.",
        ],
      },

      {
        name: "Full Stack Ebook Builder with AI",
        learn: [
          "Developed an AI-powered ebook generator integrating the OpenAI API.",
          "Implemented authentication, ebook customization, and export/download features.",
          "Built a dynamic content generation pipeline with responsive UI design.",
        ],
      },
    ],
    others: [
      {
        id: 1,
        name: "Youtube Clone",
        url: "https://your-youtube-clone-url.com",
      },
      {
        id: 2,
        name: "Resume Tracking App",
        url: "https://your-resume-tracking-url.com",
      },
      {
        id: 3,
        name: "Cart Functionality",
        url: "https://your-cart-functionality-url.com",
      },
      {
        id: 4,
        name: "Hotel Reservation App",
        url: "https://your-hotel-reservation-url.com",
      },
      {
        id: 5,
        name: "Movie Mobile App",
        url: "https://your-movie-mobile-url.com",
      },
      {
        id: 6,
        name: "AI Integrated Chat App",
        url: "https://your-ai-chat-url.com",
      },
      {
        id: 7,
        name: "Real Estate App",
        url: "https://github.com/helaluddin-swe/Destination-Real-Estate",
      },
      { id: 8, name: "Blog App", url: "https://your-blog-url.com" },
    ],
  },

  {
    section: "skills",
    label: "SKILLS",
    skillList: [
      {
        label: "Languages",
        set: ["C", "JAVA", "Python", "Javascript (ES6+)"],
      },
      {
        label: "Frontend",
        set: ["ReactJs(useContext,useReducer)", "Nextjs", " HTML", "EJS","Redux"],
      },
      {
        label: "Backend",
        set: ["Nodejs", "Bun", "Express", " TypeScript", "Javascript"],
      },
      {
        label: "Database",
        set: ["MongoDB", "MySQL", " Postgrss", "SQL"],
      },
      {
        label: "Cloud",
        set: ["AWS", "Netlify", "Vercel","Render","Docker"],
      },
      {
        label: "Style & Responsive",
        set: [
          "CSS",
          "SCSS",
          "Tailwind",
          "Bootstrap",
          "Shandcn Ui",
          "Material UI",
          "Framer Motion",
          "daisyUI"
        ],
      },
      {
        label: "AI Integration",
        set: ["Openai", "Geminiai", "Huggingface"],
      },
    ],
  },
  {
    section: "achievement",
    label: "ACHIEVEMENT",
    list: [
      "Published Research Paper-2025",
      "Upazilla Science Fair Award-2018(3-category)",
    ],
  },
];
