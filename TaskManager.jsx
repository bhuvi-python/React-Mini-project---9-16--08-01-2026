import { useState } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState([
    { name: "Do homework", completed: false },
    { name: "Clean the room", completed: false },
    { name: "Buy groceries", completed: false },
  ]);

  const toggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h2>Task Manager</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(index)}
            />

            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
