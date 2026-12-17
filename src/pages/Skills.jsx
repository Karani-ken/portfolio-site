import { skills } from "../data/profile.js";

export default function Skills() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Skills</h1>
      <p className="mt-3 text-lg text-slate-600">
        The tools I use to build for the web.
      </p>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <li key={skill.id} className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-xl font-bold text-sky-700">{skill.name}</h2>
            <p className="mt-2 text-slate-600">{skill.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
