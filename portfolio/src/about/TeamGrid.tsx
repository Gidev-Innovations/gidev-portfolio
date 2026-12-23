import { useState } from "react";
import Reveal from "../components/Reveal";
import ResponsiveImage from "../components/ResponsiveImage";
import { team, type TeamMember } from "../data/team";

const initials = (name: string) =>
  name.split(" ").filter(Boolean).slice(-2).map((w) => w[0]).join("");

const Portrait = ({ member, size }: { member: TeamMember; size: string }) =>
  member.photo ? (
    <ResponsiveImage
      name={member.photo}
      alt={member.photoAlt ?? `Portrait of ${member.name}`}
      sizes="(min-width: 768px) 50vw, 90vw"
      className="h-full w-full object-cover"
    />
  ) : (
    <span
      aria-hidden="true"
      className={`flex h-full w-full items-center justify-center font-bold text-gray-950 ${size}`}
      style={{ backgroundColor: "var(--color-brand-light)" }}
    >
      {initials(member.name)}
    </span>
  );

export default function TeamGrid() {
  const [selected, setSelected] = useState(0);
  const person = team[selected];

  return (
    <section aria-labelledby="team-heading" className="mb-28">
      <Reveal className="rounded-[28px] bg-gray-950 p-6 md:p-12">
        <h2 id="team-heading" className="text-4xl md:text-6xl font-semibold tracking-[-0.04em] text-white">
          Meet the people
          <span className="block" style={{ color: "var(--color-brand)" }}>
            behind your project
          </span>
        </h2>
        <p className="mt-4 max-w-md text-gray-300">Pick a face to see what they do.</p>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-[2fr_3fr]" aria-live="polite">
          <div className="aspect-square overflow-hidden rounded-3xl -rotate-2 motion-safe:transition-transform motion-safe:duration-300 hover:rotate-0">
            <Portrait member={person} size="text-7xl" />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-white">{person.name}</h3>
            <p className="mt-1 font-semibold" style={{ color: "var(--color-brand)" }}>
              {person.role}
            </p>
            <p className="mt-4 leading-relaxed text-gray-300">{person.bio}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {person.skills.map((skill) => (
                <li key={skill} className="rounded-full border border-gray-700 px-4 py-1.5 text-sm text-white">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {team.map((member, i) => (
            <button
              key={member.name}
              type="button"
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
              className={`group rounded-2xl p-2 text-left motion-safe:transition-all motion-safe:duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                selected === i ? "bg-white" : "bg-gray-900"
              }`}
            >
              <span className="block aspect-square overflow-hidden rounded-xl">
                <Portrait member={member} size="text-3xl" />
              </span>
              <span className={`mt-2 block text-sm font-semibold ${selected === i ? "text-gray-950" : "text-white"}`}>
                {member.name}
              </span>
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}