import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="text-6xl font-bold text-sky-700">404</p>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">
        The address you typed does not match any page on this site.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-lg bg-sky-700 px-6 py-3 font-semibold text-white hover:bg-sky-900"
      >
        Back to home
      </Link>
    </section>
  );
}
