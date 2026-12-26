import { Bookmark, Download, FileText, MoreHorizontal } from "lucide-react";
import { fileUrl } from "../lib/api";
export default function ResourceCard({ resource, onBookmark, bookmarked = false }) {
  const date = resource.createdAt ? new Date(resource.createdAt).toLocaleDateString() : "Recently";
  return <article className="surface group p-4 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-black/20">
    <div className="flex items-start justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300"><FileText size={21}/></div><button onClick={() => onBookmark?.(resource._id)} title="Bookmark" className={`rounded-lg p-2 ${bookmarked ? "text-indigo-600" : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`}><Bookmark size={18} fill={bookmarked ? "currentColor" : "none"}/></button></div>
    <div className="mt-4"><span className="rounded-md bg-indigo-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">{resource.category}</span><h3 className="mt-3 line-clamp-2 min-h-12 text-sm font-bold leading-6 text-slate-800 dark:text-slate-100">{resource.title}</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{resource.subject} · Semester {resource.semester}</p></div>
    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400 dark:border-slate-800"><span>{resource.uploadedBy?.name || "Student"} · {date}</span><a href={fileUrl(resource.fileUrl)} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-800 dark:text-indigo-300"><Download size={14}/> Open</a></div>
  </article>;
}
