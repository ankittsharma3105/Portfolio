 // Skills Section Logo's
import htmlLogo from './assets/tech_logo/HTML.png';
import cssLogo from './assets/tech_logo/CSS.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/REACT.png';
import jsx from './assets/tech_logo/jsx.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import mysqlLogo from './assets/tech_logo/MySql.jpg';
import php from './assets/tech_logo/PHP.svg';
import githubLogo from './assets/tech_logo/GitHub.png';
import vscodeLogo from './assets/Tools/VS_code.jpg';
import ChatGPT from './assets/Tools/ChatGPT.jpg';
import Gemini from './assets/Tools/Gemini.png';
import Canva from './assets/Tools/Canva.png';
import Perplexity from './assets/Tools/Perplexity.jpg';

// Experience Section Logo's
import Nueve from './assets/company_logo/Nueve.jpg';
import SumanHC from './assets/company_logo/SumanHC.png';

// Education Section Logo's
import MDU from './assets/education_logo/MDU.png';

// Project Section Logo's



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'PHP', logo: php },
      { name: 'MySQL', logo: mysqlLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'jsx', logo: jsx },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS_Code', logo: vscodeLogo },
      { name: 'Gemini', logo: Gemini },
      { name: 'ChatGPT', logo: ChatGPT },
      { name: 'Canva', logo: Canva },
      { name: 'Perplexity', logo: Perplexity },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: Nueve,
      role: "FrontEnd Developer",
      company: "Nueve PTY LTD",
      date: "Sept 2020 - Nov 2020",
      desc: " Assisted in developing and maintaining frontend components of web applications using HTML, CSS, and JavaScript. Collaborated with the design and backend teams to ensure UI/UX consistency and responsiveness. Contributed to code optimization and documentation efforts for improved maintainability.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Tailwind CSS",
      ],
    },
    {
      id: 1,
      img: SumanHC,
      role: "Wordpress Developer",
      company: "Suman Homoeopathic Clinic",
      date: "August 2025 - Present",
      desc: "Developing a professional healthcare website for a homoeopathic clinic using WordPress. Currently building a doctor connectivity platform with responsive design, doctor profiles, and patient communication features. Working on extending the platform with a comprehensive patient management system to handle appointments and clinic operations.",
      skills: [
        "JavaScript",
        "HTML",
        "Wordpress",
        "CSS",
        "SQL",
      ],
    },
    
  ];
  
  export const education = [
    {
      id: 0,
      img: MDU,
      school: "Maharshi Dayanand University, Rohtak, Haryana",
      date: "Sept 2017 - July 2021",
      grade: "64.9%",
      desc: "Completed Bachelor of Technology in Computer Science Engineering from MDU with 64.9%  aggregate. Gained comprehensive knowledge in core CS fundamentals including Data Structures,  Algorithms, Web Development, Database Management, and Software Engineering principles.  Built strong technical foundations in HTML, CSS, JavaScript, and responsive design through  practical coursework and projects. Actively participated in technical workshops and collaborative team projects that enhanced problem-solving and communication skills.",
      degree: " B.Tech (Computer Science Engineering)",
      initials: "MDU",
    },
    {
      id: 1,
      // img: bsaLogo,
      school: "Sarvodaya Bal Vidhyalaya, No.1, Molarband,Badarpur, Delhi",
      date: "Sept 2016 - Aug 2017",
      grade: "56.7%",
      desc: "Completed Class 12th from SBV Molarband with 56.7% marks. Developed foundational knowledge in Science and Mathematics, which laid the groundwork for pursuing Computer Science Engineering at the university level.",
      degree: "CBSE(XII) - PCM ",
      initials: "SBV No.1",

    },
    {
      id: 2,
      // img: vpsLogo,
      school: "Sarvodaya Bal Vidhyalaya, No.1, Molarband,Badarpur, Delhi",
      date: "Apr 2014 - March 2015",
      grade: "78%",
      desc: "Completed Class 10th from SBV Molarband with 7.0 CGPA. Successfully balanced academics while developing interest in technology and problem-solving through extracurricular activities.",
      degree: "CBSE(X) ",
      initials: "SBV No.1",

    },
    
  ];
  
  export const projects = [
    {
      id: 0,
      title: "SAML e-Learning WebApp – Front-End Developer",
      description: " Developed and deployed a full-featured e-learning platform frontend using modern web technologies including HTML5, CSS3, and JavaScript. Engineered responsive and interactive user interfaces to enhance student engagement and learning experience across desktop and mobile devices. Key Responsibilities & Achievements: Designed and implemented reusable React components for course modules, user dashboards, and assessment pages with focus on accessibility and performance optimization Collaborated with backend developers to integrate RESTful APIs for course data retrieval and user authentication, ensuring seamless data flow Implemented responsive design patterns using CSS Grid and Flexbox, achieving 100% responsiveness across all devices. Optimized frontend performance, reducing page load time by 30% through code splitting and lazy loading techniques.",
      image: Nueve,
      tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    },
    {
      id: 1,
      title: "Sumanhomoeoclinic.com – WordPress Developer",
      description:
        "Developing a professional healthcare website for a homoeopathic clinic using WordPress. Currently building a doctor connectivity platform with responsive design, doctor profiles, and patient communication features. Working on extending the platform with a comprehensive patient management system to handle appointments and clinic operations.",
      image: SumanHC,
      tags: ["WordPress", "PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
      webapp: "https://sumanhomoeoclinic.com/",
    },
  ];  