import {useState,useEffect} from 'react';
import {api} from './api';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Courses from './pages/Courses';
import Registration from './pages/Registration';
import Attendance from './pages/Attendance';
import Exams from './pages/Exams';
import Library from './pages/Library';
import Finance from './pages/Finance';
import CampusLife from './pages/CampusLife';
import IdCard from './pages/IdCard';
import Settings from './pages/Settings';
import Users from './pages/Users';
const studentPages={Dashboard,Profile,Courses,Registration,Attendance,Exams,Library,Finance,'Campus Life':CampusLife,'ID Card':IdCard,Settings};
const adminPages={Users,Settings};
const keys=['me','courses','exams','schedule','news','events'];
const hashPage=()=>decodeURIComponent(location.hash.slice(1));
export default function App(){
 const [token,setToken]=useState(sessionStorage.token);
 const [hash,setHash]=useState(hashPage);
 const [data,setData]=useState();
 const [error,setError]=useState('');
 const refresh=()=>Promise.all(keys.map(k=>api(k))).then(r=>setData(Object.fromEntries(keys.map((k,i)=>[k,r[i]]))),e=>setError(e.message));
 useEffect(()=>{if(token)refresh()},[token]);
 useEffect(()=>{const f=()=>setHash(hashPage());addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 let view;
 if(!token)view=<Login onLogin={t=>{sessionStorage.token=t;setToken(t)}}/>;
 else if(!data)view=<p className="p-6">{error||'Loading…'}</p>;
 else{
  const pages=data.me.role==='admin'?adminPages:studentPages;
  const name=pages[hash]?hash:Object.keys(pages)[0],Page=pages[name];
  view=<div className="min-h-screen bg-slate-50 text-slate-900">
   <Sidebar items={Object.keys(pages)} active={name} user={data.me}/>
   <main className="max-w-5xl p-4 pb-24 md:ml-60 md:p-8"><Page {...data} refresh={refresh}/></main>
  </div>;
 }
 return <><Toast/>{view}</>;
}
