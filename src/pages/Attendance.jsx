import { Card, Row } from "../components/ui";
import { percent } from "../utils";
export default function Attendance({ me: { attendance } }) {
  const p = percent(attendance),
    present = attendance.filter((a) => a.present).length;
  return (
    <Card title="Attendance">
      <div
        className="mx-auto grid size-40 place-items-center rounded-full"
        style={{ background: `conic-gradient(#10b981 ${p}%,#e2e8f0 0)` }}
      >
        <div className="grid size-32 place-items-center rounded-full bg-white text-3xl font-bold">
          {p}%
        </div>
      </div>
      <Row title="Present" end={present} />
      <Row title="Absent" end={attendance.length - present} />
      <Row title="Total classes" end={attendance.length} />
    </Card>
  );
}
