import { useState } from "react";

const AddTask = ({ onAddTask }) => {
  const [task, setTask] = useState("");

  const handleChange = (e) => {
    e.preventDefault();
    setTask(e.target.value);
  };

  return (
    <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-md border border-gray-200 max-w-xl mx-auto">
      <input
        type="text"
        value={task}
        onChange={handleChange}
        placeholder="Add a new task..."
        className="flex-1 rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      />

      <button
        onClick={() => {
          setTask("");
          onAddTask(task);
        }}
        className="rounded-lg bg-blue-500 px-5 py-2 text-white font-medium transition duration-200 hover:bg-blue-600 active:scale-95"
      >
        Add
      </button>
    </div>
  );
};

export default AddTask;
