import { useState } from "react";
import { FileUp, UploadCloud } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import api from "../lib/api";

export default function Upload() {
  const navigate = useNavigate();
  const [form,setForm] = useState({title:"",description:"",subject:"",category:"Notes",semester:"1"});
  const [file,setFile] = useState(null);
  const [busy,setBusy] = useState(false);
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = async e => {
    e.preventDefault();
    if(!file) return toast.error("Please select a PDF, DOC or DOCX file.");
    const body = new FormData(); Object.entries(form).forEach(([k,v])=>body.append(k,v)); body.append("file",file);
    setBusy(true);
    try { await api.post("/resources",body,{headers:{"Content-Type":"multipart/form-data"}}); toast.success("Resource uploaded successfully!"); navigate("/my-uploads"); }
    catch(err){toast.error(err.response?.data?.message || "Upload failed. Please try again.");}
    finally{setBusy(false);}
  };
  const field="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white";
  return <div className="mx-auto max-w-3xl space-y-6"><div><p className="text-xs font-bold uppercase tracking-[.15em] text-indigo-600 dark:text-indigo-300">Contribute</p><h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">Upload a resource</h1><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Share study material that can help other students.</p></div>
    <form onSubmit={submit} className="surface space-y-5 p-5 sm:p-7"><div><label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Resource title *</label><input required name="title" value={form.title} onChange={update} placeholder="e.g. Data Structures — Unit 3 Notes" className={field}/></div><div><label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Description</label><textarea name="description" value={form.description} onChange={update} rows="3" placeholder="What will students find in this file?" className={field}/></div><div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Subject *</label><input required name="subject" value={form.subject} onChange={update} placeholder="e.g. Database Management" className={field}/></div><div><label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Semester *</label><select name="semester" value={form.semester} onChange={update} className={field}>{Array.from({length:8},(_,i)=><option key={i+1} value={i+1}>Semester {i+1}</option>)}</select></div></div><div><label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Category *</label><select name="category" value={form.category} onChange={update} className={field}>{["Notes","Assignments","Previous Year Papers","Practical Files","Other"].map(x=><option key={x}>{x}</option>)}</select></div>
      <div><label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Choose file *</label><label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 px-5 py-9 text-center transition hover:border-indigo-400 dark:border-indigo-500/30 dark:bg-indigo-500/5"><div className="grid h-12 w-12 place-items-center rounded-xl bg-white text-indigo-600 shadow-sm dark:bg-slate-800"><UploadCloud size={23}/></div><span className="mt-3 text-sm font-bold text-slate-800 dark:text-slate-100">{file ? file.name : "Click to choose your study file"}</span><span className="mt-1 text-xs text-slate-500">PDF, DOC or DOCX · Maximum 15 MB</span><input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={e=>setFile(e.target.files?.[0] || null)}/></label></div>
      <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800 sm:flex-row"><button type="button" onClick={()=>navigate(-1)} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300">Cancel</button><button disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-60"><FileUp size={17}/>{busy?"Uploading...":"Publish resource"}</button></div>
    </form></div>;
}
