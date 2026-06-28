import TaskCard from "./TaskCard";

function TaskList({ tasks, deleteTask, editTask }) {
  return (
    <div>
      <h2>All Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        tasks.map((task) => (
         <TaskCard
  key={task._id}
  task={task}
  deleteTask={deleteTask}
  editTask={editTask}
/>
        ))
      )}
    </div>
  );
}

export default TaskList;