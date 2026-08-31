export const profile = {
  name: "Abhishek Sharma",
  title: "Frontend Developer",
  tagline: "Immediate Joiner",
  summary:
    "Frontend Developer with 1 year of professional experience in developing responsive and modern web applications using React.js, JavaScript, HTML5, CSS3, Tailwind CSS, and Bootstrap. Experienced in building reusable UI components, responsive layouts, and user-friendly interfaces with a strong focus on clean code, performance, and modern design.",
  location: "Roorkee, Uttarakhand",
  email: "sharmaabhishek4563@gmail.com",
  phone: "9068486536",
  resumeFile: "/Abhishek_Sharma_Resume.pdf",
  social: {
    linkedin:
      "https://www.linkedin.com/in/abhishek-sharma-5524a736a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    // Placeholder — Abhishek will share the real GitHub profile link later.
    github: "https://github.com/abhishek-sharma",
    email: "mailto:sharmaabhishek4563@gmail.com",
    phone: "tel:+919068486536",
  },
};

export const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Bootstrap",
  "Figma",
  "WordPress",
  "Git & GitHub",
  "MySQL (Basic)",
];

export const aiTools = ["ChatGPT", "Claude"];

export const languages = ["Hindi", "English"];

export const education = [
  {
    degree: "Bachelor of Computer Application",
    score: "72%",
    institution: "Phonics Group of Institutions",
    period: "2023 - 2026",
  },
  {
    degree: "Intermediate",
    score: "81.6%",
    institution: "C.B.S.E",
    period: "2020",
  },
  {
    degree: "High School",
    score: "76%",
    institution: "C.B.S.E",
    period: "2018",
  },
];

export const experience = [
  {
    company: "Paawani Group Pvt. Ltd.",
    role: "Frontend Developer",
    period: "Sep 2025 - Aug 2026",
    projects: [
      {
        name: "MakeMyEducation",
        link: "https://makemyeducation.com/",
        points: [
          "Developed and maintained responsive web applications using Next.js, JavaScript, HTML, CSS, and Tailwind CSS, building reusable UI components with a focus on clean design and user experience.",
          "Collaborated with the development team to implement new features, manage frontend state, fix UI issues, optimize performance, and ensure cross-device responsiveness.",
        ],
      },
      {
        name: "Mohan Maya",
        link: "https://mohan-maya.vercel.app/",
        points: [
          "Developed and maintained responsive web applications using React.js, JavaScript, HTML, CSS, and Tailwind CSS, building reusable UI components with a focus on clean design and user experience.",
          "Collaborated with the development team to implement new features, manage frontend state, fix UI issues, optimize performance, and ensure cross-device responsiveness.",
        ],
      },
      {
        name: "Singhamit & Associates",
        link: null,
        badge: "Not Deployed Yet",
        points: [
          "Developed responsive web applications using React.js, JavaScript, HTML, CSS, and Tailwind CSS, creating reusable UI components with a focus on clean design and user experience, while working with Python (Basic) and MySQL (Basic) for backend and database integration.",
          "Contributed to frontend and basic backend development by implementing features, managing application state, integrating APIs, resolving UI issues, and ensuring responsive performance across devices.",
        ],
      },
    ],
  },
  {
    company: "Glee Business Pvt. Ltd.",
    role: "Frontend Developer Intern",
    period: "Jun 2025 - Aug 2025",
    projects: [
      {
        name: "Helical Consulting",
        link: "https://www.helical.consulting/",
        points: [
          "Developed responsive web applications using JavaScript, HTML, CSS, and Bootstrap, creating clean, user-friendly interfaces with reusable UI elements and responsive layouts.",
          "Worked closely with the development team to implement new features, troubleshoot UI issues, improve website performance, and ensure consistent functionality across different devices.",
        ],
      },
    ],
  },
];

export const aiAssisted = {
  title: "AI-Assisted Development",
  points: [
    "Used ChatGPT and Claude AI for code assistance, debugging, troubleshooting, UI implementation, optimization, and development research.",
    "Leveraged AI tools to improve development efficiency while reviewing, testing, and adapting generated solutions.",
  ],
};

export const projects = experience.flatMap((job) =>
  job.projects.map((p) => ({ ...p, company: job.company }))
);
