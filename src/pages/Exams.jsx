import {Card,Row} from '../components/ui';
export default function Exams({exams}){
 const days=new Set(exams.map(e=>+e.date.slice(8)));
 return <><Card title="May 2024"><div className="grid grid-cols-7 gap-1 text-center">
   {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=><small key={d}>{d}</small>)}<i/><i/><i/>
   {Array.from({length:31},(_,i)=><span key={i} className={days.has(i+1)?'rounded-full bg-blue-800 text-white':''}>{i+1}</span>)}
  </div></Card>
  <Card title="Exam schedule">{exams.map(e=><Row key={e._id} title={e.title} sub={`${e.date}, ${e.time}`} end={e.room}/>)}</Card></>;
}
