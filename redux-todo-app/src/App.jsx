import { useSelector } from "react-redux";
import AddTodo from "./components/AddTodo";
import TodoFilter from "./components/TodoFilter";
import TodoList from "./components/TodoList";

function App() {
  const todos = useSelector((state) => state.todos.todos);

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingCount = todos.filter(
    (todo) => !todo.completed
  ).length;

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1>My Todo App</h1>

        <p className="subtitle">
          Manage your daily tasks with Redux Toolkit
        </p>

        <div className="stats">
          <div className="stat-box">
            <h3>{todos.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-box">
            <h3>{completedCount}</h3>
            <p>Completed</p>
          </div>

          <div className="stat-box">
            <h3>{pendingCount}</h3>
            <p>Pending</p>
          </div>
        </div>

        <AddTodo />

        <TodoFilter />

        <TodoList />

        <p className="footer-text">
          Built with React & Redux Toolkit
        </p>
      </div>
    </div>
  );
}

export default App;