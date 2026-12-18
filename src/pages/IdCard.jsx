import { Card, Row } from "../components/ui";
export default function IdCard({ me }) {
  return (
    <div className="flex justify-center mx-auto max-w-xs text-center h-110 w-50">
      <Card title="Northbridge University">
        <div className="mx-auto my-3 grid size-20 place-items-center rounded-full bg-blue-50 text-2xl text-blue-800">
          {me.name.split(" ").map((w) => w[0])}
        </div>
        <h3 className="text-xl font-bold">{me.name}</h3>
        <Row title="Roll no." end={me.roll}/>
        <Row title="Program" end={me.program}/>
        <Row title="Valid up to" end="30 June 2026"/>
      </Card>
    </div>
  );
}
