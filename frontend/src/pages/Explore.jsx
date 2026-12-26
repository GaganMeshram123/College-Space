import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import api from "../lib/api";
import ResourceCard from "../components/ResourceCard";

export default function Explore() {
  const [params] = useSearchParams();
  const [q,setQ] = useState(params.get("q") || "");
  const [semester,setSemester] = useState("");
  const [category,setCategory] = useState("");
  const [resources,setResources] = useState([]);
  const [loading,setLoading] = useState(true);
  const load = async () => {
    setLoading(true);
    try { const {data} = await api.get("/resources",{params:{q,semester,category}}); setResources(data.resources || []); }
    catch(e){ toast.error(e.response?.data?.message || "Could not fetch resources."); }
    finally{setLoading(false);}
  };
  useEffect(()=>{load();},[semester,category]);
  return <div className="space-y-6"><div><p className="text-xs font-bold uppercase tracking-[.15em] text-indigo-600 dark:text-indigo-300">Discover</p><h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">Explore resources</h1><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Find notes, assignments and study material shared by students.</p></div>
    <div className="surface flex flex-col gap-3 p-4 md:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18}/><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&load()} placeholder="Search by title or subject..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"/></div><select value={semester} onChange={e=>setSemester(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"><option value="">All semesters</option>{Array.from({length:8},(_,i)=><option key={i+1} value={i+1}>Semester {i+1}</option>)}</select><select value={category} onChange={e=>setCategory(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"><option value="">All categories</option>{["Notes","Assignments","Previous Year Papers","Practical Files","Other"].map(x=><option key={x}>{x}</option>)}</select><button onClick={load} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700">Search</button></div>
    <div className="flex items-center gap-2 text-sm text-slate-500"><SlidersHorizontal size={16}/>{resources.length} resources found</div>
    {loading ? <p className="py-10 text-center text-sm text-slate-500">Loading resources...</p> : resources.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{resources.map(r=><ResourceCard key={r._id} resource={r}/>)}</div> : <div className="surface py-14 text-center text-sm text-slate-500">No resources found. Try a different search or filter.</div>}
  </div>;
}
