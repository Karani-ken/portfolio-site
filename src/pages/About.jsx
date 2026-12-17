import { profile } from "../data/profile.js";

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">About me</h1>

      <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-700">
        {profile.bio.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10 rounded-xl bg-white p-6 shadow md:p-8">
        <h2 className="text-lg font-bold text-sky-700">Currently learning</h2>
        <p className="mt-2 text-slate-700">{profile.learning}</p>
      </div>
    </section>
  );
}
