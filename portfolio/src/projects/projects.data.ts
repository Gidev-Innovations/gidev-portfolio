import type { ImageName } from "../data/images";

/**
 * Work shown on /projects. Each entry describes what changed: who it was for,
 * the problem, what we built, and the result.
 *
 * Rules for adding entries:
 *   - Nothing invented. Unknown facts are `null` (or empty) with a
 *     TODO(human) marker; the page hides a section until it has content.
 *   - `outcome` must be verifiable. No invented metrics, percentages, or
 *     revenue figures; a true qualitative result is fine.
 *   - `client` must be a real, named client who has agreed to be referenced,
 *     or a truthful description such as "Private client, retail sector".
 *   - `quote` only with the client's written approval.
 */
type ProjectKind = "Client project" | "Open-source studio project" | "Studio project";

export type Project = {
  /** URL segment: /projects/<slug> */
  slug: string;
  title: string;
  /** Honest label shown as a tag on cards: who the work was for. */
  kind: ProjectKind;
  client: string;
  /** One line on who the client is and what they sell. */
  clientDescription: string;
  sector: string;
  /** Year delivered; null hides it. */
  year: string | null;
  image: ImageName;
  imageAlt: string;
  /** Show on the homepage "Selected work" teasers. */
  featured: boolean;
  /** Service ids (see src/data/services.ts) this project demonstrates. */
  serviceIds: string[];
  /** One-line hook used on cards and as the meta description. */
  summary: string;
  /**
   * Studio projects only: one line under the card. Studio cards link to the
   * live product (new tab) instead of the detail page.
   */
  whyWeBuiltIt?: string;
  problem: string | null;
  whatWeDid: string;
  features: string[];
  screenshots: { image: ImageName; alt: string }[];
  outcome: string | null;
  quote: { text: string; attribution: string } | null;
  technologies: string[];
  /** Optional public product URL. */
  liveUrl?: string;
  /** Optional public source repository. */
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "lakeside-healthcare",
    featured: false,
    serviceIds: ["web-apps"],
    title: "Lakeside Healthcare Management System",
    // Client work. Gidev asked not to name clients in the text of these four entries.
    kind: "Client project",
    client: "Private client, healthcare sector",
    clientDescription: "A healthcare provider with clinical and operations staff.",
    sector: "Healthcare",
    // TODO(human): year delivered.
    year: null,
    image: "lakeside-hms",
    imageAlt: "Healthcare staff sign-in screen on a dark teal background",
    summary:
      "A staff web app that brings patients, appointments, operation schedules, shifts and leave requests into one workspace.",
    // TODO(human): how the team worked before, and what wasn't working.
    problem: null,
    whatWeDid:
      "We built a sign-in-only web app for healthcare staff. Clinical work and staff operations sit side by side, so the people caring for patients and the people organising shifts work from the same system.",
    features: [
      "Patient lists with acuity levels and patient summaries",
      "Appointments and operation schedules",
      "Care updates, recent treatments and staff messages",
      "Shift attendance and leave requests",
      "Analytics with clinical and staffing reports",
    ],
    screenshots: [],
    // TODO(human): one real outcome; qualitative is fine.
    outcome: null,
    quote: null,
    technologies: ["React", "Supabase"],
    liveUrl: "https://lakeside-hms.vercel.app/",
  },
  {
    slug: "human-resource-management-system",
    featured: false,
    serviceIds: ["web-apps"],
    title: "Human Resource Management System",
    kind: "Client project",
    client: "Private client, outsourcing sector",
    clientDescription: "A Kenyan outsourcing company with teams in Nairobi, Mombasa and Kisumu.",
    sector: "Human resources",
    // TODO(human): year delivered.
    year: null,
    image: "impact-hrms",
    imageAlt: "HR system sign-in page with attendance and payslip previews",
    summary:
      "An HR system covering attendance, leave, payroll and hiring for every branch, in one place.",
    // TODO(human): how HR was run before, and what wasn't working.
    problem: null,
    whatWeDid:
      "We built one web app for the whole employee journey, from recruitment to payslips. Staff sign in with their work email, and an administrator creates each account.",
    features: [
      "Employee records",
      "Attendance and leave",
      "Payroll, with tax and levies worked out",
      "Recruitment and performance",
      "Reports across branches",
    ],
    screenshots: [],
    // TODO(human): one real outcome; qualitative is fine.
    outcome: null,
    quote: null,
    technologies: ["React", "React Router", "Tailwind", "Supabase"],
    liveUrl: "https://impact-outsourcing-hrms-brown.vercel.app/login",
  },
  {
    slug: "r-flex",
    featured: false,
    serviceIds: ["ecommerce"],
    title: "R-Flex E-commerce Website",
    kind: "Client project",
    client: "Private client, fashion retail sector",
    clientDescription: "A streetwear brand selling sneakers.",
    sector: "Fashion retail",
    year: "2024",
    image: "r-flex-site",
    imageAlt: "Online store homepage with the headline Step into style over a wall of sneakers",
    summary:
      "An online store for a streetwear brand, with a sneaker catalogue priced in Kenyan shillings, new arrivals and a cart.",
    // TODO(human): how R-Flex sold before the build and what wasn't working.
    problem: null,
    whatWeDid:
      "We designed and built an online store around the brand's bold black-and-white look. Shoppers can browse the collection, open a product, add it to the cart and reach the team on WhatsApp.",
    features: [
      "Shop, new arrivals and product pages",
      "Prices in Kenyan shillings",
      "Shopping cart",
      "WhatsApp contact from the store",
    ],
    screenshots: [],
    // TODO(human): one real outcome; qualitative is fine.
    outcome: null,
    quote: null,
    technologies: ["React", "React Router", "Tailwind"],
    liveUrl: "https://rflexweb.vercel.app",
  },
  {
    slug: "professional-portfolio",
    featured: false,
    serviceIds: ["business-websites"],
    title: "Professional Portfolio Website",
    kind: "Client project",
    client: "Private client, events sector",
    clientDescription: "An event host, MC, panel moderator and voice-over artist.",
    sector: "Events and media",
    // TODO(human): year delivered.
    year: null,
    image: "professional-portfolio",
    imageAlt: "Round gold monogram logo with a microphone on a dark background",
    summary:
      "A portfolio website for an event host, MC and voice-over artist, with past events, video work and an easy way to get in touch.",
    // TODO(human): what the client used before, and what wasn't working.
    problem: null,
    whatWeDid:
      "We built a single-page portfolio that shows event organisers what the client does, with videos to watch. Services, recent events and videos lead to a clear contact section.",
    features: [
      "Services: hosting, moderation, communications support and voice-over",
      "Recent events",
      "Videos of hosted events and voice-over work",
      "Contact section",
    ],
    screenshots: [],
    // TODO(human): one real outcome; qualitative is fine.
    outcome: null,
    quote: null,
    technologies: ["React", "Tailwind", "Framer Motion"],
    liveUrl: "https://mcmichelle.com/",
  },
];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function featuredProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
