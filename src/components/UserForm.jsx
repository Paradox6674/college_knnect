import {Card,Input,Button} from './ui';
import {toast} from '../api';
const text={roll:'Roll number',name:'Full name',program:'Program',email:'Email',phone:'Phone',dob:'Date of birth (YYYY-MM-DD)',address:'Address',emergency:'Emergency contact'};
const nums={semester:'Semester',cgpa:'CGPA',credits:'Credits earned'};
const lists={
 enrolled:['Courses','[{"code":"CSE-202","grade":"A"}]'],
 attendance:['Attendance: 1 = present, 0 = absent, from 1 May 2024','[1,1,0,1]'],
 books:['Library books','[{"title":"","author":"","due":"2024-05-25"}]'],
 fees:['Fees','[{"item":"Tuition Fee","amount":50000,"paid_on":null}]']};
export default function UserForm({doc,onSave,onCancel}){
 const submit=e=>{
  e.preventDefault();
  const f=Object.fromEntries(new FormData(e.target)),out={id:doc.id,...f};
  for(const k of Object.keys(lists)){
   try{out[k]=JSON.parse(f[k]);if(!Array.isArray(out[k]))throw 0}catch{return toast(`"${lists[k][0].split(':')[0]}" must be a valid JSON array, like ${lists[k][1]}`,'error')}
  }
  onSave(out);
 };
 const field=(k,label,type='text')=><label key={k} className="text-sm text-slate-600">{label}<Input name={k} type={type} step="any" defaultValue={doc[k]??''}/></label>;
 return <Card title={doc.id?`Edit ${doc.name}`:'Add student'}><form onSubmit={submit}>
  <div className="grid gap-x-4 sm:grid-cols-2">
   {Object.entries(text).map(([k,l])=>field(k,l))}{Object.entries(nums).map(([k,l])=>field(k,l,'number'))}
   <label className="text-sm text-slate-600">Password<Input name="password" type="password" placeholder={doc.id?'Leave blank to keep the current one':'Default: student123'}/></label>
  </div>
  {Object.entries(lists).map(([k,[l]])=><label key={k} className="text-sm text-slate-600">{l}
   <textarea name={k} rows={4} defaultValue={JSON.stringify(doc[k]||[])} className="my-1 mb-3 block w-full rounded-lg border border-slate-300 p-2.5 font-mono text-xs outline-none focus:border-blue-600"/></label>)}
  <Button>Save</Button> <Button type="button" kind="ghost" onClick={onCancel}>Cancel</Button>
 </form></Card>;
}
