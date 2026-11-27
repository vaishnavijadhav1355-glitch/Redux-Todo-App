import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  deleteTodo,
  editTodo,
  toggleTodo,
} from "../features/todo/todoSlice";

function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);

  const handleSave = () => {
    if (newTitle.trim() !== "") {
      dispatch(
        editTodo({
          id: todo.id,
          title: newTitle.trim(),
        })
      );

      setEditing(false);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch(toggleTodo(todo.id))}
      />

      {editing ? (
        <input
          className="edit-input"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
      ) : (
        <span className="todo-title">{todo.title}</span>
      )}

      <div className="actions">
        {editing ? (
          <>
            <button className="save-btn" onClick={handleSave}>
              Save
            </button>

            <button
              className="cancel-btn"
              onClick={() => {
                setNewTitle(todo.title);
                setEditing(false);
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            className="edit-btn"
            onClick={() => setEditing(true)}
          >
            Edit
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() => dispatch(deleteTodo(todo.id))}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;