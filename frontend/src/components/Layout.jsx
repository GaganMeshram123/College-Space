import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
export default function Layout() {
  const [open, setOpen] = useState(false);
  return <div className="min-h-screen bg-[#f7f8fc] dark:bg-[#0c1220]"><Sidebar open={open} onClose={() => setOpen(false)}/><div className="min-h-screen lg:pl-[264px]"><Header onMenuClick={() => setOpen(true)}/><main className="mx-auto max-w-[1500px] p-4 sm:p-7 lg:p-8"><Outlet/></main></div></div>;
}
