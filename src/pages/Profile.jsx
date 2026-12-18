import {save,formData} from '../api';
import {Card,Row,Input,Button} from '../components/ui';
const fields={email:'Email',phone:'Phone',address:'Address',emergency:'Emergency contact'};
export default function Profile({me,refresh}){
 return <Card title={me.name}><Row title="Roll no." sub={me.program} end={me.roll}/><Row title="Date of birth" end={me.dob}/>
  <form className="mt-3" onSubmit={e=>save('me',Object.fromEntries(formData(e))).then(ok=>ok&&refresh())}>
   {Object.entries(fields).map(([k,label])=><label key={k}>{label}<Input name={k} defaultValue={me[k]}/></label>)}<Button>Save changes</Button>
  </form></Card>;
}
