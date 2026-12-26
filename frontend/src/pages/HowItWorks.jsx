
import { Link } from "react-router-dom";
import {
  BookOpen,
  Search,
  UploadCloud,
  Download,
  Bookmark,
  ArrowRight,
  GraduationCap,
  Users,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explore study resources",
    description:
      "Browse academic resources by semester, subject and category. Find lecture notes, assignments, practical files and previous year question papers.",
  },
  {
    number: "02",
    icon: Download,
    title: "Access and download",
    description:
      "Find the material you need, preview available resources and download files to study at your own pace.",
  },
  {
    number: "03",
    icon: UploadCloud,
    title: "Upload your resources",
    description:
      "Share your notes, assignments and useful study material with other students through a simple upload process.",
  },
  {
    number: "04",
    icon: Bookmark,
    title: "Save your favourites",
    description:
      "Bookmark useful resources so you can quickly find and access them whenever you need.",
  },
];

export default function HowItWorks() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] px-5 py-16 text-slate-800">
      <div className="mx-auto max-w-5xl">

        {/* BRAND */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xl font-bold text-slate-900"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <BookOpen size={22} />
          </span>
          College<span className="text-indigo-600">Space</span>
        </Link>

        {/* INTRO */}
        <section className="mt-12 text-center">
          <span className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
            Simple and easy to use
          </span>

          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            How does{" "}
            <span className="text-indigo-600">CollegeSpace</span>{" "}
            work?
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Everything you need to discover, access and share academic
            resources. Follow these simple steps to get started.
          </p>
        </section>

        {/* STEPS */}
        <section className="mt-14 grid gap-5 sm:grid-cols-2">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={24} />
                  </div>

                  <span className="text-3xl font-bold text-slate-100">
                    {step.number}
                  </span>
                </div>

                <h2 className="mt-6 text-xl font-semibold text-slate-900">
                  {step.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* BENEFITS */}
        <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Why use CollegeSpace?
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-slate-500">
            CollegeSpace makes academic resources easier to discover and share.
            It gives students one place to organize useful learning material.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: GraduationCap,
                title: "Student-focused",
                text: "Designed around everyday academic needs.",
              },
              {
                icon: Users,
                title: "Learn together",
                text: "Share useful knowledge with fellow students.",
              },
              {
                icon: ShieldCheck,
                title: "Organized learning",
                text: "Find resources through clear categories.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon size={24} className="text-indigo-600" />
                <h3 className="mt-3 font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-10 rounded-3xl bg-indigo-600 px-6 py-12 text-center sm:px-10">
          <h2 className="text-3xl font-bold text-white">
            Ready to get started?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-indigo-100">
            Join CollegeSpace and make discovering and sharing study resources
            easier.
          </p>

          <Link
            to="/register"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Create an account <ArrowRight size={17} />
          </Link>
        </section>

        {/* FOOTER */}
        <footer className="mt-12 border-t border-slate-200 pt-6 text-center">
          <Link
            to="/"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            ← Back to CollegeSpace
          </Link>

          <p className="mt-4 text-xs text-slate-400">
            © {new Date().getFullYear()} CollegeSpace. Built for students, by students.
          </p>
        </footer>

      </div>
    </main>
  );
}
