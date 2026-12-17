import { Link } from "react-router";
import { profile } from "../data/profile.js";

export default function Home() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
        {profile.location}
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-900 md:text-6xl">
        Hi, I’m {profile.name}.
      </h1>
      <p className="mt-2 text-xl text-slate-600 md:text-2xl">{profile.role}</p>
      <p className="mt-6 max-w-2xl text-lg text-slate-700">{profile.tagline}</p>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          to="/about"
          className="rounded-lg bg-sky-700 px-6 py-3 font-semibold text-white hover:bg-sky-900"
        >
          About me
        </Link>
        <Link
          to="/skills"
          className="rounded-lg border border-sky-700 px-6 py-3 font-semibold text-sky-700 hover:bg-sky-50"
        >
          See my skills
        </Link>
      </div>
    </section>
  );
}
