import List from "../components/List";
export default function CampusLife({ news, events }) {
  return (
    <>
      <List title="News" items={news} sub="body" end="date" />
      <List title="Events" items={events} sub="place" end="date" />
    </>
  );
}
