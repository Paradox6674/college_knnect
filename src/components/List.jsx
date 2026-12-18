import {Card,Row} from './ui';
export default function List({title,items,sub,end}){
 return <Card title={title}>{items.map((x,i)=><Row key={x._id||i} title={x.title} sub={x[sub]} end={x[end]}/>)}</Card>;
}
