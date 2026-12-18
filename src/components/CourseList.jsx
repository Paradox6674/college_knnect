import {Card,Row,Badge} from './ui';
export default function CourseList({courses}){
 const mine=courses.filter(c=>c.enrolled);
 return <Card title="My courses">{mine.length?mine.map(c=><Row key={c.code} title={c.title} sub={`${c.code} · ${c.credits} credits`} end={c.grade?<Badge>{c.grade}</Badge>:'-'}/>):<p className="text-slate-500">No courses registered yet.</p>}</Card>;
}
