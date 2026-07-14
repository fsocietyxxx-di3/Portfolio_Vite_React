import ecommerceImg from "../../assets/ecommerce.png";
import budgetImg from "../../assets/budget.jpg";
import visitorImg from "../../assets/visitor.jpg";

export const profileImg = "https://i.ibb.co/PZZ2dC4s/profile.png";

export const projects = [
  {
    title: "E-commerce Website",
    desc: "An e-commerce platform built with HTML, Bootstrap, JavaScript, and PHP. Developed as a Senior High School research project for SHS in San Nicholas III, it aims to streamline the process of purchasing merchandise.",
    link: "https://github.com/fsocietyxxx-di3/E-commerce-by-Jemrex-Estrellado-",
    color: "#4DCDB9",
    image: ecommerceImg
  },
  {
    title: "BudgetWise",
    desc: "A web-based budgeting application that helps users track their income and expenses with AI-powered analysis. Built with Tailwind, and TypeScript, it provides a user-friendly interface for managing personal finances.",
    link: "https://github.com/fsocietyxxx-di3/BudgetWise",
    color: "#FF6A4C",
    image: budgetImg
  },
  {
    title: "Visitor Logbook",
    desc: "A web-based visitor logging system built using HTML, CSS, JavaScript, and XML. Developed as a course project for the subject ITEC 60 to streamline and secure visitor registration.",
    link: "https://github.com/fsocietyxxx-di3/Visitor-Logbook",
    color: "#78C173",
    image: visitorImg
  }
];

export const skills = [
  { name: "HTML", progress: 95 },
  { name: "Bootstrap", progress: 90 },
  { name: "JavaScript", progress: 60 },
  { name: "Java", progress: 60 }
];

export const serviceBubbles = [
  {
    id: "design-strategy",
    title: "DESIGN STRATEGY",
    subtitle: "ALIGNING YOUR BUSINESS & USER NEEDS",
    color: "#4DCDB9",
    hasEyes: true,
    initialX: -180,
    initialY: -160
  },
  {
    id: "user-experience",
    title: "USER EXPER—IENCE",
    subtitle: "DESIGN©",
    color: "#FF6A4C",
    initialX: 180,
    initialY: -120
  },
  {
    id: "motion",
    title: "M→TION &",
    subtitle: "INTERACTION →DESIGN",
    color: "#F78540",
    initialX: -190,
    initialY: 100
  },
  {
    id: "branding",
    title: "BRANDING &",
    subtitle: "IDENTITY ©'22 ★",
    color: "#4DCDB9",
    initialX: 190,
    initialY: 80
  }
];
