import { useState } from "react";
import { Card, Row, Input } from "../components/ui";
export default function Library({ me }) {
  const [q, setQ] = useState("");
  const books = me.books.filter((b) =>
    (b.title + b.author).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <Card title="Issued books">
      <Input
        placeholder="Search your books"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {books.map((b) => (
        <Row
          key={b.title}
          title={b.title}
          sub={b.author}
          end={"Due " + b.due}
        />
      ))}
    </Card>
  );
}
