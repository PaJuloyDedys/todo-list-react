import { useState } from "react";
import Header from "./components/Header";
import List from "./components/List";
import Modal from "./components/Modal";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [list, setList] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("All");

  function handleUpdateTask(updatedTask) {
    setList((prev) =>
      prev.map((item) => (item.id === updatedTask.id ? updatedTask : item))
    );
    setEditingTask(null);
  }

  function handleComplete(id) {
    setList((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "Incomplete" ? "Completed" : "Incomplete",
            }
          : item
      )
    );
  }

  function handleTrash(id) {
    setList((prev) => prev.filter((item) => item.id !== id));
  }

  const filteredList =
    filter === "All" ? list : list.filter((item) => item.status === filter);

  return (
    <div className="container">
      <p className="heading">todo list</p>
      <div className="app-cont">
        <Header onOpen={setIsOpen} onFilter={setFilter} />
        <List
          list={filteredList}
          handleComplete={handleComplete}
          onEdit={(task) => {
            setEditingTask(task);
            setIsOpen(true);
          }}
          handleTrash={handleTrash}
        />

        <Modal
          onOpen={setIsOpen}
          isOpen={isOpen}
          onList={setList}
          list={list}
          editingTask={editingTask}
          handleUpdateTask={handleUpdateTask}
          setEditingTask={setEditingTask}
        />
      </div>
    </div>
  );
}
