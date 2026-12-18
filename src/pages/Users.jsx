import {useState,useEffect} from 'react';
import {api,toast} from '../api';
import UserTable from '../components/UserTable';
import UserForm from '../components/UserForm';
import {Button} from '../components/ui';
const blank={roll:'',name:'',program:'B.Tech Computer Science',semester:1,cgpa:0,credits:0,email:'',phone:'',dob:'',address:'',emergency:'',enrolled:[],attendance:[],books:[],fees:[]};
const fail=e=>toast(e.message,'error');
export default function Users(){
 const [users,setUsers]=useState([]),[editing,setEditing]=useState(null);
 const load=()=>api('admin/users').then(setUsers,fail);
 useEffect(()=>{load()},[]);
 const edit=id=>api('admin/users/'+id).then(setEditing,fail);
 const remove=u=>confirm(`Delete ${u.name} (${u.roll})? This cannot be undone.`)&&api('admin/users/'+u.id,'DELETE').then(()=>{toast('Student deleted');load()},fail);
 const submit=d=>api(d.id?'admin/users/'+d.id:'admin/users',d.id?'PUT':'POST',d).then(()=>{toast('Saved');setEditing(null);load()},fail);
 if(editing)return <UserForm doc={editing} onSave={submit} onCancel={()=>setEditing(null)}/>;
 return <><div className="mb-4 flex items-center justify-between"><h1 className="text-2xl font-bold">Students ({users.length})</h1><Button onClick={()=>setEditing(blank)}>+ Add student</Button></div>
  <UserTable users={users} onEdit={edit} onDelete={remove}/></>;
}
