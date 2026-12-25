import type { ImageName } from "../data/images";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  /** One or two sentences, written or approved by the person. */
  bio: string;
  /** Portrait from `npm run images`. Falls back to initials when missing. */
  photo?: ImageName;
  photoAlt?: string;
  /** Public profile, e.g. LinkedIn or GitHub. */
  profileUrl?: string;
  skills: string[];
};

export const team: TeamMember[] = [
  {
    id: "richard-ouma",
    name: "Richard Ouma",
    role: "Co-Founder & CEO",
    bio: "Richard Ouma is a software engineer and purpose-driven leader passionate about solving the problems that hold businesses and communities back. As Co-Founder and CEO, he leads Gidev Innovations' vision and strategy, turning complex needs into reliable digital products, practical partnerships and measurable long-term growth.",
    photo: "team-richard-ouma",
    photoAlt: "Richard Ouma",
    skills: ["Leadership", "Strategy", "Digital Products"],
  },
  {
    id: "francise-ndeta",
    name: "Francise Ndeta",
    role: "Co-Founder, Head of Business Development",
    bio: "Francise Ndeta combines marketing expertise with strong data analysis to help businesses understand their audiences and make smarter growth decisions. As Head of Business Development, he builds trusted relationships, identifies valuable opportunities and helps clients turn ambitious goals into clear, workable project strategies.",
    photo: "team-francise-ndeta",
    photoAlt: "Francise Ndeta",
    skills: ["Business Development", "Relationships", "Growth"],
  },
  {
    id: "joseph-macharia",
    name: "Joseph Macharia",
    role: "Co-Founder, Operations Manager",
    bio: "Joseph Macharia is a software engineer with expertise in AI and a talent for turning ideas into dependable digital solutions. As Operations Manager, he brings technical insight and disciplined execution to every project, keeping teams aligned, workflows efficient and delivery focused on lasting client value.",
    skills: ["Operations", "Project Delivery", "Coordination"],
  },
];
