const icons={Dashboard:'🏠',Profile:'👤',Courses:'📚',Registration:'📝',Attendance:'✅',Exams:'🗓️',Library:'📖',Finance:'💳','Campus Life':'🎉','ID Card':'🪪',Settings:'⚙️',Users:'👥'};
export default function Sidebar({items,active,user}){
 return <nav className="fixed inset-x-0 bottom-0 z-10 flex gap-1 overflow-x-auto whitespace-nowrap border-t border-slate-200 bg-white p-2 md:inset-y-0 md:right-auto md:w-60 md:flex-col md:border-r md:p-4">
  <div className="mb-4 hidden md:block"><h1 className="text-lg font-bold text-blue-900">🎓 Northbridge</h1><p className="text-xs text-slate-500">Student Portal</p></div>
  {items.map(i=><a key={i} href={'#'+i} className={`rounded-lg px-3 py-2 ${i===active?'bg-blue-50 font-semibold text-blue-800':'text-slate-600 hover:bg-slate-100'}`}>{icons[i]} {i}</a>)}
  <div className="mt-auto hidden items-center gap-3 border-t border-slate-100 pt-4 md:flex">
   <div className="grid size-9 place-items-center rounded-full bg-blue-100 font-bold text-blue-800">{user.name[0]}</div>
   <div className="min-w-0"><p className="truncate text-sm font-medium">{user.name}</p><p className="text-xs capitalize text-slate-500">{user.role}</p></div>
  </div>
 </nav>;
}
