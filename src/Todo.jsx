import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div>
     
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand">Todo App</span>
      </nav>

      <div className="container mt-4">
    
        <div className="d-flex gap-2">
          <input
            className="form-control"
            value={task}
            placeholder="Enter task"
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="btn btn-primary" onClick={addTask}>
            Add Task
          </button>
        </div>

        <ul className="list-group mt-3">
          {tasks.map((t, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between"
            >
              {t}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;

