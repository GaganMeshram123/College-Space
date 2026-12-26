import { Link } from "react-router-dom";
import { BookOpen, Users, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] px-5 py-16">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-xl font-bold text-slate-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <BookOpen size={22} />
          </span>
          College<span className="text-indigo-600">Space</span>
        </Link>

        <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">About us</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
            Learning is better when knowledge is shared
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            CollegeSpace helps students discover, organize and share academic resources
            in one accessible place.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              { icon: BookOpen, title: "Organized", text: "Resources grouped by subject and category." },
              { icon: Users, title: "Community-led", text: "Students help each other succeed." },
              { icon: ShieldCheck, title: "Student-focused", text: "Simple, useful and easy to navigate." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-5">
                <Icon className="text-indigo-600" size={22} />
                <h2 className="mt-4 font-semibold text-slate-900">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
              </div>
            ))}
          </div>

          <Link
            to="/"
            className="mt-10 inline-flex rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Back to CollegeSpace
          </Link>
        </section>
      </div>
    </main>
  );
}