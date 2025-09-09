export default function Header({ onOpen, onFilter }) {
  return (
    <div className="app-header">
      <button className="btn" onClick={() => onOpen(true)}>
        Add task
      </button>

      <select className="list" onChange={(e) => onFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Incomplete">Incomplete</option>
        <option value="Completed">Completed</option>
      </select>
    </div>
  );
}
