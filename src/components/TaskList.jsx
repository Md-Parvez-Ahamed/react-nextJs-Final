import Task from "./Task";

const TaskList = ({ tasks, onDelete, onChange }) => {
  return (
    <ul>
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          onDelete={onDelete}
          onChange={onChange}
        />
      ))}
    </ul>
  );
};

export default TaskList;
