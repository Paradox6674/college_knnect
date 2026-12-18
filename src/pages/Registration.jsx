import {save,formData} from '../api';
import {Card,Button} from '../components/ui';
export default function Registration({courses,refresh}){
 return <Card title="Course registration (max 18 credits)"><form onSubmit={e=>save('registration',{codes:formData(e).getAll('codes')}).then(ok=>ok&&refresh())}>
  {courses.map(c=><label key={c.code} className="flex justify-between border-b border-slate-100 py-3"><span><input type="checkbox" name="codes" value={c.code} defaultChecked={c.enrolled} className="mr-2"/>{c.title}</span><span>{c.credits} credits</span></label>)}
  <Button>Save registration</Button></form></Card>;
}
