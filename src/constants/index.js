
import {
  reactjs,
  redis,
} from '../assets'
import {
  SiFlask,
  SiFastapi,
  SiPostgresql,
  SiCelery,
  SiLinux,
  SiNginx,
  SiOpenai,
  SiAngular,
} from "react-icons/si";
import { FaServer, FaAws } from "react-icons/fa";
import { TbBrain } from "react-icons/tb";
import python from "../assets/tech/python.png"
import django from "../assets/tech/django.png"
import Docker from "../assets/tech/docker.png"
import Aws from "../assets/tech/aws.svg"
import eduflow from "../assets/tech/eduflow.png"
import fitmyjob from "../assets/tech/fitmyjob.png"
import jobjourney from "../assets/tech/jobjourney.png"
import masterclick from "../assets/tech/masterclick.svg"
import nubot from "../assets/tech/nubot.svg"


import BridgeonLogo from "../assets/company/bridgeonLogo.jpg";


export const navLinks = [


  {
    id: "about",
    title: "About",

  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Python Backend Developer",
    Icon: FaServer,
  },
  {
    title: "AI Engineer (LLM, RAG)",
    Icon: TbBrain,
  },
  {
    title: "Cloud & Server (AWS)",
    Icon: FaAws,
  },
];
const technologies = [
  { name: "Python", icon: python },
  { name: "Django", icon: django },
  { name: "Flask", Icon: SiFlask, color: "#ffffff" },
  { name: "FastAPI", Icon: SiFastapi, color: "#05998b" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#5b93c7" },
  { name: "Redis", icon: redis },
  { name: "Celery", Icon: SiCelery, color: "#4fa863" },
  { name: "OpenAI", Icon: SiOpenai, color: "#ffffff" },
  { name: "Docker", icon: Docker },
  { name: "AWS", icon: Aws },
  { name: "Linux", Icon: SiLinux, color: "#fcc624" },
  { name: "Nginx", Icon: SiNginx, color: "#009639" },
  { name: "React JS", icon: reactjs },
  { name: "Angular", Icon: SiAngular, color: "#dd0031" },
];



const experiences = [
  {
    title: "Python Backend Developer",
    company_name: "Nucore Software Solutions",
    initials: "N",
    iconBg: "#383E56",
    date: "Dec 2025 - Present",
    points: [
      "Built nuBot, an LLM assistant that answers from the platform's complete live data, using function calling designed to add features without raising AI cost.",
      "Built AI features that create issues from text or voice and generate custom alert mail templates.",
      "Built an SLA reporting engine with business-day and timezone calculations, automated scheduling, report history and email delivery.",
      "Built email systems using AWS SES, Lambda and the Gmail API, and HiveDesk email ticketing with reply threading, duplicate handling, ticket splitting and AI suggested replies.",
      "Developed Flask REST APIs, improved PostgreSQL queries and fixed production issues.",
    ],
  },
  {
    title: "Python Backend Developer (Contract)",
    company_name: "Byteboot Software Solutions",
    initials: "B",
    iconBg: "#383E56",
    date: "Oct 2025 - Dec 2025",
    points: [
      "Built secure REST APIs with Django REST Framework for Ola Credit, a fintech application.",
      "Integrated Experian, MetaMap, Samsung Knox and payment APIs.",
      "Built credit scoring, customer onboarding and finance approval workflows.",
    ],
  },
  {
    title: "Python Developer",
    company_name: "FitMyJob",
    initials: "F",
    iconBg: "#383E56",
    date: "Feb 2025 - Sep 2025",
    points: [
      "Built Master Click, a local business listing and used-item marketplace, end to end using FastAPI, React.js, PostgreSQL and AWS S3, with WhatsApp OTP login, Razorpay payments and Google Maps search.",
      "Handled the Master Click server: AWS setup, Linux, Nginx, deployment and maintenance.",
      "Worked on the Django backend of the FitMyJob job portal as part of a team.",
      "Integrated OpenAI to extract data from resumes and auto-fill candidate profiles, and built scheduled background jobs using APScheduler.",
    ],
  },
  {
    title: "Python Full-Stack Developer Intern",
    company_name: "Bridgeon",
    icon: BridgeonLogo,
    iconBg: "#383E56",
    date: "Sep 2024 - Feb 2025",
    points: [
      "Built REST APIs and React.js screens with Django and PostgreSQL.",
      "Built a microservices job tracking app and a learning management system using Docker, Redis, Celery and AWS.",
    ],
  },
];




const projects = [
  {
    name: "Master Click",
    description:
      "A local business listing and used-item marketplace built end to end, with WhatsApp OTP login, Razorpay payments and Google Maps search. I also handled its server: AWS setup, Linux, Nginx, deployment and maintenance.",
    tags: [
      {
        name: "FastAPI",
        color: "blue-text-gradient",
      },
      {
        name: "React",
        color: "pink-text-gradient",
      },
      {
        name: "PostgreSQL",
        color: "green-text-gradient",
      },
      {
        name: "AWS",
        color: "blue-text-gradient",
      },
      {
        name: "Nginx",
        color: "white-text-gradient",
      },
    ],
    image: masterclick,
    source_code_links: {},
  },
  {
    name: "nuBot (AI Assistant)",
    description:
      "An LLM assistant that answers from the platform's complete live data. It uses function calling designed to add features without raising AI cost. Built at Nucore Software Solutions.",
    tags: [
      {
        name: "LLM",
        color: "blue-text-gradient",
      },
      {
        name: "Function calling",
        color: "pink-text-gradient",
      },
      {
        name: "RAG",
        color: "green-text-gradient",
      },
      {
        name: "Flask",
        color: "white-text-gradient",
      },
    ],
    image: nubot,
    source_code_links: {},
  },
  {
    name: "FitMyJob",
    description:
      "A job portal. I worked on its Django backend as part of a team, integrated OpenAI to extract data from resumes and auto-fill candidate profiles, and built scheduled background jobs using APScheduler.",
    tags: [
      {
        name: "Django",
        color: "blue-text-gradient",
      },
      {
        name: "PostgreSQL",
        color: "white-text-gradient",
      },
      {
        name: "OpenAI",
        color: "pink-text-gradient",
      },
      {
        name: "APScheduler",
        color: "green-text-gradient",
      },
    ],
    image: fitmyjob,
    source_code_links: {},
  },
  {
    name: "Job Journey",
    description:
      "A microservices job tracking app built with Django, PostgreSQL and React.js screens, using Docker, Redis, Celery and AWS.",
    tags: [
      {
        name: "Django",
        color: "blue-text-gradient",
      },
      {
        name: "React",
        color: "pink-text-gradient",
      },
      {
        name: "Microservices",
        color: "green-text-gradient",
      },
      {
        name: "Docker",
        color: "blue-text-gradient",
      },
      {
        name: "Redis",
        color: "white-text-gradient",
      },
      {
        name: "Celery",
        color: "green-text-gradient",
      },
      {
        name: "AWS",
        color: "blue-text-gradient",
      },
    ],
    image: jobjourney,
    source_code_links: {},
  },
  {
    name: "Eduflow (LMS)",
    description:
      "A learning management system built with Django, PostgreSQL and React.js screens, using Docker, Redis, Celery and AWS.",
    tags: [
      {
        name: "Django",
        color: "blue-text-gradient",
      },
      {
        name: "React",
        color: "pink-text-gradient",
      },
      {
        name: "Docker",
        color: "blue-text-gradient",
      },
      {
        name: "Redis",
        color: "white-text-gradient",
      },
      {
        name: "Celery",
        color: "green-text-gradient",
      },
      {
        name: "AWS",
        color: "blue-text-gradient",
      },
    ],
    image: eduflow,
    source_code_links: {},
  },
];

export { services, technologies, experiences, projects };
