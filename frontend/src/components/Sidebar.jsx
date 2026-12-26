import { NavLink, useNavigate } from "react-router-dom";
import { BookOpen, LayoutDashboard, Compass, UploadCloud, Bookmark, FolderOpen, UserRound, Settings, GraduationCap, LogOut, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const main = [
  ["/", "Overview", LayoutDashboard],
  ["/explore", "Explore resources", Compass],
  ["/upload", "Upload resource", UploadCloud],
  ["/bookmarks", "My bookmarks", Bookmark],
  ["/my-uploads", "My uploads", FolderOpen],
];
const account = [["/profile", "My profile", UserRound], ["/settings", "Settings", Settings]];
export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const linkClass = ({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"}`;
  const renderLinks = (items) => items.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === "/"} onClick={onClose} className={linkClass}><Icon size={18}/>{label}</NavLink>);
  return <>
    {open && <button aria-label="Close menu" onClick={onClose} className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-slate-200 bg-white px-4 py-5 transition-transform dark:border-slate-800 dark:bg-[#111a2a] lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="mb-9 flex items-center justify-between px-2">
        <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"><GraduationCap size={23}/></div><div><p className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">CollegeSpace</p><p className="text-[11px] font-semibold tracking-wide text-slate-400">LEARN • SHARE • GROW</p></div></div>
        <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"><X size={18}/></button>
      </div>
      <p className="mb-2 px-3 text-[10px] font-extrabold tracking-[.16em] text-slate-400">WORKSPACE</p>
      <nav className="space-y-1">{renderLinks(main)}</nav>
      <p className="mb-2 mt-8 px-3 text-[10px] font-extrabold tracking-[.16em] text-slate-400">PERSONAL</p>
      <nav className="space-y-1">{renderLinks(account)}</nav>
      <div className="mt-auto">
        <div className="mb-4 rounded-2xl bg-indigo-50 p-4 dark:bg-indigo-500/10"><div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-indigo-600 dark:bg-slate-800"><BookOpen size={17}/></div><p className="text-sm font-bold text-slate-800 dark:text-slate-100">Knowledge grows when shared.</p><p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">Help your classmates by sharing useful study material.</p><button onClick={() => { navigate("/upload"); onClose?.(); }} className="mt-3 text-xs font-bold text-indigo-700 dark:text-indigo-300">Share a resource →</button></div>
        <div className="flex items-center gap-3 border-t border-slate-100 px-2 pt-4 dark:border-slate-800"><div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200">{user?.name?.[0]?.toUpperCase() || "S"}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-slate-800 dark:text-slate-100">{user?.name || "Student"}</p><p className="text-xs text-slate-400">{user?.role || "Guest"}</p></div><button title="Log out" onClick={() => { logout(); navigate("/login"); }} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><LogOut size={17}/></button></div>
      </div>
    </aside>
  </>;
}
