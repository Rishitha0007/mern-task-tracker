import { useState } from "react";
import API from "../services/api";

function TaskForm({ fetchTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    try {
  const response = await API.post("/tasks", {
    title,
    description,
    status: "Pending",
  });

  console.log("Task Added:", response.data);
  await fetchTasks();

  alert("Task added successfully!");

  setTitle("");
  setDescription("");
} catch (error) {
  console.error(error);
  alert("Failed to add task");
}

    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Task</h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button type="submit">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;