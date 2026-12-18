import {api,save,formData} from '../api';
import {Card,Input,Button} from '../components/ui';
export default function Settings(){
 const logout=()=>api('logout','POST').finally(()=>{sessionStorage.clear();location.reload()});
 return <><Card title="Change password"><form onSubmit={e=>save('password',Object.fromEntries(formData(e)))}>
   <Input type="password" name="current" placeholder="Current password" required/><Input type="password" name="next" placeholder="New password (8+ characters)" minLength={8} required/><Button>Change password</Button>
  </form></Card><Button onClick={logout}>Log out</Button></>;
}
