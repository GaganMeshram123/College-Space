
import { Link } from "react-router-dom";
import {
  BookOpen,
  Search,
  UploadCloud,
  Download,
  Bookmark,
  Users,
  FileText,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  Clock,
  Library,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import ChatbotWidget from "../components/chatbot/ChatbotWidget";

const subjects = [
  { name: "Computer Engineering", code: "CO", icon: "💻", resources: "Notes, PYQs & Practicals" },
  { name: "Information Technology", code: "IT", icon: "🌐", resources: "Notes, Assignments & PYQs" },
  { name: "Artificial Intelligence", code: "AI", icon: "🤖", resources: "Study material & Projects" },
  { name: "Electronics", code: "EX", icon: "⚡", resources: "Notes & Practical files" },
  { name: "Mechanical", code: "ME", icon: "⚙️", resources: "Notes & Previous papers" },
  { name: "Civil Engineering", code: "CE", icon: "🏗️", resources: "Notes & Assignments" },
];

const features = [
  {
    icon: Search,
    title: "Find study material easily",
    description:
      "Search for notes, assignments, practical files and previous year question papers.",
  },
  {
    icon: UploadCloud,
    title: "Share your knowledge",
    description:
      "Upload your study resources and help other students learn better.",
  },
  {
    icon: Bookmark,
    title: "Save useful resources",
    description:
      "Bookmark important study materials and access them whenever you need.",
  },
  {
    icon: ShieldCheck,
    title: "Organized resources",
    description:
      "Find resources organized by semester, subject and category.",
  },
  {
    icon: Clock,
    title: "Save your time",
    description:
      "Spend less time searching for study material and more time learning.",
  },
  {
    icon: Users,
    title: "Learn together",
    description:
      "Build a helpful student community where everyone can contribute.",
  },
];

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

function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    window.location.href = `/login?search=${encodeURIComponent(search)}`;
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-slate-800">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <BookOpen size={22} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              College<span className="text-indigo-600">Space</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#subjects" className="transition hover:text-indigo-600">
              Explore
            </a>
            <a href="#features" className="transition hover:text-indigo-600">
              Features
            </a>
            <a href="#about" className="transition hover:text-indigo-600">
              About
            </a>
            <a href="#how-it-works" className="transition hover:text-indigo-600">
              How it works
            </a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Get Started
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
            <div className="flex flex-col gap-4 text-sm font-medium">
              <a href="#subjects" onClick={() => setMenuOpen(false)}>Explore</a>
              <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Log in</Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-indigo-600 px-4 py-3 text-center text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="overflow-hidden px-5 pb-20 pt-20 lg:pb-28 lg:pt-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
              <Sparkles size={15} />
              A smarter way to study together
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Your entire semester,
              <span className="block text-indigo-600">
                organized in one place.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Discover notes, assignments, practical files and previous year
              question papers. Share knowledge and make your college life easier
              with CollegeSpace.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-8 flex max-w-xl flex-col gap-3 rounded-xl border border-slate-200 bg-white p-2 shadow-sm sm:flex-row"
            >
              <div className="flex flex-1 items-center gap-3 px-3">
                <Search size={20} className="shrink-0 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search notes, subjects, resources..."
                  className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400"
                />
              </div>

              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Search Resources
              </button>
            </form>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-green-600" />
                Student-focused platform
              </span>
              <span className="flex items-center gap-2">
                <BookOpen size={17} className="text-indigo-600" />
                Organized study material
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700"
              >
                Start Exploring <ArrowRight size={17} />
              </Link>
              <a
                href="#how-it-works"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                How It Works
              </a>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-indigo-200/50 blur-3xl" />
            <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-violet-200/50 blur-3xl" />

            <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-200/70 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Study Dashboard</p>
                  <p className="mt-1 text-xs text-slate-500">Your learning space</p>
                </div>
                <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
                  <GraduationCap size={23} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-indigo-50 p-4">
                  <BookOpen className="mb-3 text-indigo-600" size={21} />
                  <p className="text-2xl font-bold text-slate-900">8</p>
                  <p className="mt-1 text-xs text-slate-500">Semesters</p>
                </div>
                <div className="rounded-xl bg-violet-50 p-4">
                  <FileText className="mb-3 text-violet-600" size={21} />
                  <p className="text-2xl font-bold text-slate-900">Notes</p>
                  <p className="mt-1 text-xs text-slate-500">Study resources</p>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900">Browse by category</h3>
                  <span className="text-xs text-indigo-600">View all</span>
                </div>

                {[
                  { name: "Lecture Notes", detail: "Subject-wise notes", icon: BookOpen },
                  { name: "Assignments", detail: "Practice material", icon: FileText },
                  { name: "Previous Year Papers", detail: "Exam preparation", icon: Library },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="mb-3 flex items-center gap-3 rounded-xl border border-slate-100 p-3"
                    >
                      <div className="rounded-lg bg-slate-100 p-2.5 text-indigo-600">
                        <Icon size={19} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800">{item.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
                      </div>
                      <ArrowRight size={16} className="text-slate-400" />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
              <div className="rounded-lg bg-green-50 p-2 text-green-600">
                <UploadCloud size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Share knowledge</p>
                <p className="text-xs text-slate-500">Help other students</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SUBJECTS */}
      <section id="subjects" className="border-y border-slate-100 bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Explore resources
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Find what you need to learn
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Explore study material across different engineering branches and subjects.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <Link
                to="/login"
                key={subject.code}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                    {subject.icon}
                  </div>
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                    {subject.code}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600">
                  {subject.name}
                </h3>
                <p className="mt-2 text-sm text-slate-500">{subject.resources}</p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-indigo-600">
                  Explore subject <ArrowRight size={16} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-24 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Simple process
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How CollegeSpace works
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Everything you need to access and share study resources in four simple steps.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="text-center">
                  <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <Icon size={28} />
                    <span className="absolute -right-3 -top-3 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Why CollegeSpace?
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything for a better learning experience
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              A single platform to organize, discover and share academic resources.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 p-6 transition hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/40"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={23} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24 border-y border-slate-100 bg-white px-5 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            About us
          </p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
            Learning is better when knowledge is shared
          </h2>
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
                <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
              </div>
            ))}
          </div>

          <a
            href="#top"
            className="mt-10 inline-flex rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Back to CollegeSpace
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-indigo-600 px-6 py-14 text-center sm:px-12 sm:py-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Make your college learning easier.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-indigo-100">
            Discover useful study resources, share your knowledge and learn together
            with the CollegeSpace community.
          </p>
          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Get Started for Free <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <BookOpen size={20} />
              </div>
              <span className="text-lg font-bold text-slate-900">
                College<span className="text-indigo-600">Space</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              A shared learning space for students to discover, organize and
              contribute academic resources.
            </p>
          </div>

          <div className="flex flex-wrap gap-12">
            <div>
              <h4 className="mb-4 text-sm font-semibold text-slate-900">Platform</h4>
              <div className="flex flex-col gap-3 text-sm text-slate-500">
                <a href="#subjects" className="hover:text-indigo-600">Explore</a>
                <a href="#features" className="hover:text-indigo-600">Features</a>
                <a href="#how-it-works" className="hover:text-indigo-600">How it works</a>
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold text-slate-900">Company</h4>
              <div className="flex flex-col gap-3 text-sm text-slate-500">
                <a href="#about" className="hover:text-indigo-600">About us</a>
                <Link to="/login" className="hover:text-indigo-600">Log in</Link>
                <Link to="/register" className="hover:text-indigo-600">Sign up</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} CollegeSpace. Built for students, by students.
        </div>
      </footer>
      {/* CollegeSpace AI Assistant */}
      <ChatbotWidget />

    </div>
  );
}

export default Landing;