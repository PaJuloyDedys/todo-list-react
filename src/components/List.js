import ListEl from "./ListEl";

export default function List({ list, handleComplete, onEdit, handleTrash }) {
  return (
    <div className="app-list">
      {list.length === 0 ? (
        <p className="empty-list">No todos</p>
      ) : (
        list.map((item) => (
          <ListEl
            key={item.id}
            list={item}
            handleComplete={handleComplete}
            onEdit={() => onEdit(item)}
            handleTrash={handleTrash}
          />
        ))
      )}
    </div>
  );
}
