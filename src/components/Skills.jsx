import SkillsCard from "./SkillsCard";
import CertificationsCard from "./CertificationsCard";
import {
  FaAngular,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaPython,
  FaSass,
} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { BsTypescript } from "react-icons/bs";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  SiExpress,
  SiMongodb,
  SiPrimeng,
  SiReactrouter,
  SiAxios,
  SiLeetcode,
  SiDotnet,
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import { VscVscode } from "react-icons/vsc";
import { MdOutlineHub } from "react-icons/md";
import { TbApi, TbChartBar, TbBrandCSharp, TbSql } from "react-icons/tb";

// Skill groups, kept in sync with the résumé.
// `note` (optional) shows a small line under the card title.
const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { SkillName: "React", SkillIcon: FaReact },
      { SkillName: "JavaScript", SkillIcon: IoLogoJavascript },
      { SkillName: "TypeScript", SkillIcon: BsTypescript },
      { SkillName: "HTML", SkillIcon: FaHtml5 },
      { SkillName: "CSS", SkillIcon: FaCss3Alt },
      { SkillName: "SCSS", SkillIcon: FaSass },
      { SkillName: "Tailwind CSS", SkillIcon: RiTailwindCssFill },
      { SkillName: "Angular", SkillIcon: FaAngular },
      { SkillName: "PrimeNG", SkillIcon: SiPrimeng },
    ],
  },
  {
    title: "React Ecosystem",
    skills: [
      { SkillName: "React Router", SkillIcon: SiReactrouter },
      { SkillName: "Context API", SkillIcon: MdOutlineHub },
      { SkillName: "Axios", SkillIcon: SiAxios },
      { SkillName: "REST API integration", SkillIcon: TbApi },
      { SkillName: "Recharts", SkillIcon: TbChartBar },
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      { SkillName: "C#", SkillIcon: TbBrandCSharp },
      { SkillName: "ASP.NET Core", SkillIcon: SiDotnet },
      { SkillName: "MYSQL", SkillIcon: TbSql },
      // { SkillName: "SQL Server", SkillIcon: DiMsqlServer },
      { SkillName: "Python", SkillIcon: FaPython },
    ],
  },
  {
    title: "Tools & Design",
    skills: [
      { SkillName: "Git", SkillIcon: FaGitAlt },
      { SkillName: "GitHub", SkillIcon: FaGithub },
      { SkillName: "VS Code", SkillIcon: VscVscode },
      { SkillName: "Figma", SkillIcon: FaFigma },
    ],
  },
  {
    title: "Currently Learning",
    note: "Scaler Full Stack program: backend modules in progress",
    skills: [
      { SkillName: "Node.js", SkillIcon: FaNodeJs },
      { SkillName: "Express.js", SkillIcon: SiExpress },
      { SkillName: "MongoDB", SkillIcon: SiMongodb },
      { SkillName: "DSA (LeetCode)", SkillIcon: SiLeetcode },
    ],
  },
];

// Certifications & training, newest first (same as the résumé)
const Certifications = [
  {
    name: "Full Stack Development",
    issuer: "Scaler Academy",
    date: "In progress",
    inProgress: true,
  },
  { name: "Low-Level Design module", issuer: "Scaler Academy", date: "2026" },
  { name: "Database and SQL", issuer: "Scaler", date: "Jan 2026" },
  { name: "Responsive Web Design", issuer: "freeCodeCamp", date: "Oct 2020" },
];

function Skills() {
  return (
    // id on the whole section (not just the heading) so the navbar can tell
    // when you're anywhere inside Skills
    <div id="Skills">
      <h2 className="section-title">Skills</h2>
      <div className="section-underline"></div>
      {/* 1 column on phones, 2 on tablets, 3 on laptops (5 skill cards + certifications = 2 rows of 3) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SkillsInfo.map((info) => (
          <SkillsCard key={info.title} {...info} />
        ))}
        <CertificationsCard certifications={Certifications} />
      </div>
    </div>
  );
}

export default Skills;
