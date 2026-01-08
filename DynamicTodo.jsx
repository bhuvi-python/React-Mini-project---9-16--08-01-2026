import { useState } from "react";

function DynamicTodo() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  const addTask = (e) => {
    e.preventDefault();
    if (!task.trim()) return; // ignore empty input

    setTaskList([...taskList, task]);
    setTask(""); // clear input
  };

  const removeTask = (index) => {
    const updatedList = taskList.filter((_, i) => i !== index);
    setTaskList(updatedList);
  };

  return (
    <div>
      <h2>Dynamic Todo List</h2>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ padding: "8px", width: "200px" }}
        />

        <button
          type="submit"
          style={{
            padding: "8px 15px",
            marginLeft: "10px",
            cursor: "pointer",
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Add
        </button>
      </form>

      <ul style={{ marginTop: "20px" }}>
        {taskList.map((item, index) => (
          <li key={index} style={{ marginBottom: "8px" }}>
            {item}
            <button
              onClick={() => removeTask(index)}
              style={{
                marginLeft: "10px",
                padding: "3px 8px",
                cursor: "pointer",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DynamicTodo;
