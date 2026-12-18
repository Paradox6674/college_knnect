import { api, toast } from "../api";
import { Card, Row, Button } from "../components/ui";
const money = (n) => "₹ " + n.toLocaleString("en-IN");
export default function Finance({ me: { fees }, refresh }) {
  const due = fees.reduce((s, f) => s + (f.paid_on ? 0 : f.amount), 0);
  const pay = () =>
    confirm("Make a demo payment?") &&
    api("fees/pay", "POST").then(refresh, (e) => toast(e.message, "error"));
  return (
    <Card title="Fee summary">
      <p className="text-3xl font-bold">{money(due)}</p>
      <p>Total due</p>
      {fees.map((f) => (
        <Row
          key={f.item}
          title={f.item}
          sub={f.paid_on ? "Paid on " + f.paid_on : "Unpaid"}
          end={money(f.amount)}
        />
      ))}
      {due > 0 && <Button onClick={pay}>Pay now (demo)</Button>}
    </Card>
  );
}
