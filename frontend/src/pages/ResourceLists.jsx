import { useEffect, useState } from "react";
import { Bookmark, FolderOpen } from "lucide-react";
import { toast } from "sonner";
import api from "../lib/api";
import ResourceCard from "../components/ResourceCard";

export function MyUploads() {
  const [items,setItems]=useState([]);
  useEffect(()=>{api.get("/resources/mine").then(r=>setItems(r.data.resources||[])).catch(e=>toast.error(e.response?.data?.message||"Could not load uploads."));},[]);
  const remove=async id=>{if(!confirm("Delete this resource?"))return;try{await api.delete(`/resources/${id}`);setItems(v=>v.filter(x=>x._id!==id));toast.success("Resource deleted");}catch(e){toast.error(e.response?.data?.message||"Delete failed");}};
  return <section className="space-y-5"><div><p className="text-xs font-bold uppercase tracking-[.15em] text-indigo-600 dark:text-indigo-300">Your contributions</p><h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">My uploads</h1><p className="mt-1 text-sm text-slate-500">Resources you have shared with the community.</p></div>{items.length?<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map(r=><div key={r._id} className="space-y-2"><ResourceCard resource={r}/><button onClick={()=>remove(r._id)} className="px-2 text-xs font-bold text-rose-600">Delete resource</button></div>)}</div>:<div className="surface py-14 text-center"><FolderOpen className="mx-auto text-slate-400"/><p className="mt-3 text-sm text-slate-500">You haven't uploaded anything yet.</p></div>}</section>;
}
export function Bookmarks() {
  const [items,setItems]=useState([]);
  const load=()=>api.get("/bookmarks").then(r=>setItems(r.data.resources||[])).catch(e=>toast.error(e.response?.data?.message||"Could not load bookmarks."));
  useEffect(()=>{load();},[]);
  const remove=async id=>{try{await api.delete(`/bookmarks/${id}`);setItems(v=>v.filter(x=>x._id!==id));toast.success("Bookmark removed");}catch(e){toast.error("Could not remove bookmark");}};
  return <section className="space-y-5"><div><p className="text-xs font-bold uppercase tracking-[.15em] text-indigo-600 dark:text-indigo-300">Saved for later</p><h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">My bookmarks</h1><p className="mt-1 text-sm text-slate-500">Your personal collection of useful study material.</p></div>{items.length?<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map(r=><ResourceCard key={r._id} resource={r} onBookmark={remove} bookmarked/>)}</div>:<div className="surface py-14 text-center"><Bookmark className="mx-auto text-slate-400"/><p className="mt-3 text-sm text-slate-500">No bookmarks yet. Save resources from Explore.</p></div>}</section>;
}
