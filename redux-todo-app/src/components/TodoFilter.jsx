import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/todo/todoSlice";

function TodoFilter() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.todos.filter);

  const filters = ["all", "completed", "pending"];

  return (
    <div className="filters">
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => dispatch(setFilter(item))}
          className={filter === item ? "active" : ""}
        >
          {item.charAt(0).toUpperCase() + item.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default TodoFilter;