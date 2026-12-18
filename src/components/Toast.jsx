import {useState,useEffect} from 'react';
export default function Toast(){
 const [t,setT]=useState(null);
 useEffect(()=>{
  let id;const f=e=>{setT(e.detail);clearTimeout(id);id=setTimeout(()=>setT(null),3000)};
  addEventListener('toast',f);return()=>{removeEventListener('toast',f);clearTimeout(id)};
 },[]);
 return t&&<div className={`fixed right-4 top-4 z-50 rounded-lg px-4 py-3 text-white shadow-lg ${t.type==='error'?'bg-red-600':'bg-emerald-600'}`}>{t.msg}</div>;
}
