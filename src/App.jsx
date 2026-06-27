import { useReducer } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { initialTasks } from "./data/tasks";
import taskReducer from "./reducer/taskReducer";

const App = () => {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  const getNextId = (data) => {
    const maxId = data.reduce(
      (pre, curr) => (pre && pre > curr.id ? pre : curr.id),
      0,
    );

    return maxId + 1;
  };

  // add a new Taskm

  // const handleAddNewTask = (text) => {
  //   setTasks([
  //     ...tasks,
  //     {
  //       id: getNextId(tasks),
  //       text: text,
  //       done: false,
  //     },
  //   ]);
  // };
  const handleAddNewTask = (text) => {
    dispatch({
      type: "added",
      text: text,
      id: getNextId(tasks),
    });
  };

  // handle Delete Task

  // const handledeleteTask = (taskId) => {
  //   const updateTask = tasks.filter((t) => t.id !== taskId);
  //   setTasks(updateTask);
  // };
  const handledeleteTask = (taskId) => {
    dispatch({
      type: "deleted",
      id: taskId,
    });
  };

  //  hadle change task

  // const handleChangeTask = (task) => {
  //   const changeTask = tasks.map((t) => {
  //     if (t.id === task.id) {
  //       return task;
  //     } else {
  //       return t;
  //     }
  //   });
  //   setTasks(changeTask);
  // };
  const handleChangeTask = (task) => {
    dispatch({
      type: "changed",
      task: task,
    });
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
