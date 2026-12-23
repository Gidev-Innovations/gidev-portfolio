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
    bio: "Richard Ouma leads Gidev Innovations' vision and growth, guiding the team as it turns practical ideas into useful digital products and trusted partnerships.",
    photo: "team-richard-ouma",
    photoAlt: "Richard Ouma",
    skills: ["Leadership", "Strategy", "Digital Products"],
  },
  {
    id: "francise-ndeta",
    name: "Francise Ndeta",
    role: "Co-Founder, Head of Business Development",
    bio: "Francise Ndeta leads Gidev Innovations' business development, building trusted relationships and helping teams turn goals into clear project opportunities.",
    skills: ["Business Development", "Relationships", "Growth"],
  },
  {
    id: "joseph-macharia",
    name: "Joseph Macharia",
    role: "Co-Founder, Operations Manager",
    bio: "Joseph Macharia manages Gidev Innovations' operations, keeping projects organised, aligned and moving smoothly from planning through delivery.",
    skills: ["Operations", "Project Delivery", "Coordination"],
  },
];
