import { useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { initialTasks } from "./data/tasks";

const App = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const getNextId = (data) => {
    const maxId = data.reduce(
      (pre, curr) => (pre && pre > curr.id ? pre : curr.id),
      0,
    );

    return maxId + 1;
  };

  // add a new Taskm

  const handleAddNewTask = (text) => {
    setTasks([
      ...tasks,
      {
        id: getNextId(tasks),
        text: text,
        done: false,
      },
    ]);
  };

  // handle Delete Task

  const handledeleteTask = (taskId) => {
    const updateTask = tasks.filter((t) => t.id !== taskId);
    setTasks(updateTask);
  };

  //  hadle change task

  const handleChangeTask = (task) => {
    const changeTask = tasks.map((t) => {
      if (t.id === task.id) {
        return task;
      } else {
        return t;
      }
    });
    setTasks(changeTask);
  };
  return (
    <div>
      <h1>Prague itinerary</h1>
      <AddTask onAddTask={handleAddNewTask} />
      <TaskList
        tasks={tasks}
        onDelete={handledeleteTask}
        onChange={handleChangeTask}
      />
    </div>
  );
};

export default App;
