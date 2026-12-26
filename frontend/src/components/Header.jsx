import { Bell, Menu, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
export default function Header({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  return <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-[#0f1929]/90 sm:px-7">
    <div className="flex items-center gap-3"><button onClick={onMenuClick} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"><Menu size={21}/></button><div className="relative hidden w-72 md:block"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17}/><input onKeyDown={e => e.key === "Enter" && navigate(`/explore?q=${encodeURIComponent(e.currentTarget.value)}`)} placeholder="Search notes, subjects..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-900"/></div></div>
    <div className="flex items-center gap-2"><button onClick={toggleTheme} title="Toggle theme" className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">{theme === "light" ? <Moon size={19}/> : <Sun size={19}/>}</button><button className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"><Bell size={19}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500"/></button><div className="ml-2 hidden h-9 w-px bg-slate-200 dark:bg-slate-700 sm:block"/><button onClick={() => navigate("/profile")} className="flex items-center gap-2 rounded-xl p-1.5 pr-2 hover:bg-slate-50 dark:hover:bg-slate-800"><div className="grid h-8 w-8 place-items-center rounded-full bg-indigo-600 text-xs font-bold text-white">{user?.name?.[0]?.toUpperCase() || "S"}</div><span className="hidden max-w-28 truncate text-sm font-semibold text-slate-700 dark:text-slate-200 sm:block">{user?.name || "Student"}</span></button></div>
  </header>;
}
