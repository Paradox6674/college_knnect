import StatCard from '../components/StatCard';
import CourseList from '../components/CourseList';
import List from '../components/List';
import {percent} from '../utils';
export default function Dashboard({me,courses,schedule,news,events}){
 return <>
  <div className="mb-5 rounded-2xl bg-linear-to-r from-blue-800 to-indigo-600 p-6 text-white"><p className="text-sm opacity-80">Welcome back,</p><h1 className="text-2xl font-bold">{me.name} 👋</h1><p className="text-sm opacity-80">{me.program} · Roll {me.roll}</p></div>
  <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
   <StatCard icon="🎯" label="Current CGPA" value={me.cgpa} progress={me.cgpa*10}/><StatCard icon="📅" label="Semester" value={me.semester}/>
   <StatCard icon="🏅" label="Credits earned" value={me.credits+' / 120'} progress={me.credits/1.2}/><StatCard icon="✅" label="Attendance" value={percent(me.attendance)+'%'} progress={percent(me.attendance)}/>
  </div>
  <div className="grid items-start gap-4 lg:grid-cols-2">
   <CourseList courses={courses}/><List title="Today's schedule" items={schedule} sub="time" end="room"/>
   <List title="Campus news" items={news} sub="date"/><List title="Upcoming events" items={events} sub="place" end="date"/>
  </div></>;
}
