import {Button} from './ui';
export default function UserTable({users,onEdit,onDelete}){
 if(!users.length)return <p className="rounded-2xl bg-white p-8 text-center text-slate-500">No students yet. Click “Add student”.</p>;
 return <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"><table className="w-full text-left text-sm">
  <thead className="bg-slate-50 text-slate-500"><tr>{['Student','Roll no.','Program','Sem',''].map(h=><th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
  <tbody>{users.map(u=><tr key={u.id} className="border-t border-slate-100">
   <td className="px-4 py-3"><div className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-blue-100 font-bold text-blue-800">{u.name[0]}</span><span>{u.name}<small className="block text-slate-500">{u.email}</small></span></div></td>
   <td className="px-4 py-3">{u.roll}</td><td className="px-4 py-3">{u.program}</td><td className="px-4 py-3">{u.semester}</td>
   <td className="space-x-2 whitespace-nowrap px-4 py-3 text-right"><Button kind="ghost" className="!mt-0" onClick={()=>onEdit(u.id)}>Edit</Button><Button kind="danger" className="!mt-0" onClick={()=>onDelete(u)}>Delete</Button></td>
  </tr>)}</tbody></table></div>;
}
