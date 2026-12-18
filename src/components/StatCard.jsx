export default function StatCard({label,value,icon,progress}){
 return <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
  <div className="flex items-center justify-between"><p className="text-sm text-slate-500">{label}</p><span>{icon}</span></div>
  <p className="mt-1 text-3xl font-bold">{value}</p>
  {progress!==undefined&&<div className="mt-2 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{width:progress+'%'}}/></div>}
 </div>;
}
