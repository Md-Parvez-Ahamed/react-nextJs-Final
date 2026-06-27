import { useState } from "react";

const Task = ({ task, onDelete, onChange }) => {
  const [isEditing, setIsEditing] = useState(false);

  let textContent;

  if (isEditing) {
    textContent = (
      <div className="flex items-center gap-3 flex-1">
        <input
          type="text"
          value={task.text}
          onChange={(e) => {
            onChange({
              ...task,
              text: e.target.value,
            });
          }}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
        <button
          onClick={() => setIsEditing(false)}
          className="rounded-lg bg-green-500 px-4 py-2 text-white transition hover:bg-green-600"
        >
          Save
        </button>
      </div>
    );
  } else {
    textContent = (
      <div className="flex items-center justify-between flex-1">
        <span className="text-gray-800 font-medium">{task.text}</span>
        <button
          onClick={() => setIsEditing(true)}
          className="rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
        >
          Edit
        </button>
      </div>
    );
  }

  return (
    <li className="mb-4 rounded-xl bg-white p-4 shadow-md border border-gray-200">
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={task.done}
          onChange={(e) => {
            onChange({
              ...task,
              done: e.target.checked,
            });
          }}
          className="h-5 w-5 cursor-pointer accent-blue-500"
        />

        {textContent}

        <button
          onClick={() => onDelete(task.id)}
          className="rounded-lg bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default Task;
