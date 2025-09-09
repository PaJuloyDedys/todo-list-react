import { useState, useEffect } from "react";

export default function Modal({
  onOpen,
  isOpen,
  onList,
  list,
  editingTask,
  setEditingTask,
}) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Incomplete");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setStatus(editingTask.status);
    } else {
      setTitle("");
      setStatus("Incomplete");
    }
  }, [editingTask]);

  if (!isOpen) return null;

  const now = new Date();
  const formatted = now.toLocaleString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTask) {
      const updated = list.map((item) =>
        item.id === editingTask.id ? { ...item, title, status } : item
      );
      onList(updated);
      setEditingTask(null);
    } else {
      const newTask = {
        id: Date.now(),
        date: formatted,
        title,
        status,
      };
      onList([...list, newTask]);
    }

    onOpen(false);
  }

  return (
    <>
      <div className="modal">
        <div className="close-btn" onClick={() => onOpen(false)}>
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 24 24"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path fill="none" d="M0 0h24v24H0V0z"></path>
            <path
              d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 
                     10.59 12 5 17.59 6.41 19 12 13.41 
                     17.59 19 19 17.59 13.41 12 19 6.41z"
            ></path>
          </svg>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <h1 className="form-title">
            {editingTask ? "Edit TODO" : "Add TODO"}
          </h1>

          <label htmlFor="title" className="form-label">
            Title
            <input
              type="text"
              id="title"
              className="input input-first"
              onChange={(e) => setTitle(e.target.value)}
              value={title}
            />
          </label>

          <label htmlFor="type" className="form-label">
            Status
            <select
              id="type"
              className="option option-btn"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Incomplete" className="option">
                Incomplete
              </option>
              <option value="Completed" className="option">
                Completed
              </option>
            </select>
          </label>

          <div className="submit-btns">
            <button type="submit" className="submit add-task">
              {editingTask ? "Save Changes" : "Add Task"}
            </button>
            <button
              type="button"
              className="submit cancel"
              onClick={() => onOpen(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <div className="overflow"></div>
    </>
  );
}
