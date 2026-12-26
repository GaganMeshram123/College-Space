import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Download, FileUp, Files, Search, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext";
import ResourceCard from "../components/ResourceCard";

const Stat = ({ icon: Icon, label, value, hint, tone }) => <div className="surface p-5"><div className="flex items-center justify-between"><div className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}><Icon size={19}/></div><span className="text-[11px] font-semibold text-emerald-600">Your workspace</span></div><p className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{value}</p><p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p><p className="mt-2 text-xs text-slate-400">{hint}</p></div>;

export default function Dashboard() {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [mine, setMine] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const load = async () => {
    try {
      const [all, own, saved] = await Promise.all([
        api.get("/resources?limit=6"), user ? api.get("/resources/mine") : Promise.resolve({data:{resources:[]}}),
        user ? api.get("/bookmarks") : Promise.resolve({data:{resources:[]}})
      ]);
      setResources(all.data.resources || []); setMine(own.data.resources || []); setBookmarks(saved.data.resources || []);
    } catch (e) { toast.error(e.response?.data?.message || "Could not load dashboard data."); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const toggleBookmark = async (id) => {
    try {
      const exists = bookmarks.some(r => r._id === id);
      if (exists) { await api.delete(`/bookmarks/${id}`); setBookmarks(prev => prev.filter(r => r._id !== id)); toast.success("Bookmark removed"); }
      else { await api.post(`/bookmarks/${id}`); const r = resources.find(x => x._id === id); if (r) setBookmarks(prev => [...prev, r]); toast.success("Saved to bookmarks"); }
    } catch (e) { toast.error(e.response?.data?.message || "Please log in to bookmark."); }
  };
  return <div className="space-y-8">
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-900/10 sm:p-9">
      <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10"/><div className="pointer-events-none absolute bottom-[-100px] right-[22%] h-56 w-56 rounded-full bg-violet-400/20 blur-3xl"/>
      <div className="relative max-w-2xl"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold"><Sparkles size={14}/> YOUR LEARNING SPACE</div><h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Good to see you, {user?.name?.split(" ")[0] || "there"}! 👋</h1><p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">Your next big idea might be one page away. Discover notes, share what you know, and learn better together.</p><div className="mt-6 flex flex-wrap gap-3"><Link to="/explore" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-indigo-700 shadow-sm hover:bg-indigo-50"><Search size={16}/> Explore resources</Link><Link to="/upload" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20"><FileUp size={16}/> Upload material</Link></div></div>
    </section>
    <section><div className="mb-4 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[.15em] text-indigo-600 dark:text-indigo-300">At a glance</p><h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">Your learning overview</h2></div></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat icon={Files} label="Resources available" value={loading ? "—" : resources.length} hint="Recently shared materials" tone="bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"/><Stat icon={FileUp} label="Your uploads" value={mine.length} hint="Resources you've shared" tone="bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300"/><Stat icon={BookOpen} label="Bookmarks" value={bookmarks.length} hint="Saved for later" tone="bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300"/><Stat icon={Download} label="Your semester" value={user?.semester ? `Sem ${user.semester}` : "—"} hint={user?.department || "Keep your profile updated"} tone="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300"/></div>
    </section>
    <section><div className="mb-4 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[.15em] text-indigo-600 dark:text-indigo-300">Fresh from the community</p><h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">Recently shared resources</h2></div><Link to="/explore" className="flex items-center gap-1 text-sm font-bold text-indigo-600 hover:text-indigo-800 dark:text-indigo-300">View all <ArrowRight size={16}/></Link></div>
      {loading ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{[1,2,3].map(x=><div key={x} className="surface h-56 animate-pulse bg-slate-100 dark:bg-slate-800"/>)}</div> : resources.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{resources.slice(0,6).map(r=><ResourceCard key={r._id} resource={r} onBookmark={toggleBookmark} bookmarked={bookmarks.some(b=>b._id===r._id)}/>)}</div> : <div className="surface py-12 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"><BookOpen/></div><h3 className="mt-3 font-bold text-slate-800 dark:text-white">Your library is ready to grow</h3><p className="mt-1 text-sm text-slate-500">Be the first to share a useful study resource.</p><Link to="/upload" className="mt-4 inline-flex rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white">Upload your first resource</Link></div>}
    </section>
    <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]"><div className="surface p-5"><div className="flex items-center gap-2"><TrendingUp className="text-indigo-600" size={19}/><h3 className="font-extrabold text-slate-900 dark:text-white">Build your study library</h3></div><p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">Save useful resources as bookmarks, keep your uploads organised, and make it easier to find the material you need before exams.</p><div className="mt-4 flex flex-wrap gap-2"><Link to="/bookmarks" className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">Open bookmarks</Link><Link to="/my-uploads" className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">Manage uploads</Link></div></div><div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5 dark:border-indigo-500/20 dark:bg-indigo-500/10"><div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300"><Sparkles size={18}/><h3 className="font-extrabold">A little reminder</h3></div><p className="mt-2 text-sm leading-6 text-indigo-900/70 dark:text-indigo-100/70">Sharing one clear set of notes can help an entire class. Upload your best work and give someone a head start.</p><Link to="/upload" className="mt-3 inline-flex items-center gap-1 text-sm font-extrabold text-indigo-700 dark:text-indigo-200">Share knowledge <ArrowRight size={15}/></Link></div></section>
  </div>;
}
