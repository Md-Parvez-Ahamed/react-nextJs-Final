# React 3.12 - Extracting State Logic into a Reducer

## Overview

In this lesson, we learned why and when to move complex state logic from `useState` to `useReducer`.

As applications grow, managing multiple state updates using several `useState` hooks can become difficult. React provides the `useReducer` Hook to organize state transitions in a single place and make components easier to maintain.

---

## Why useReducer?

Consider a task management application:

- Add a task
- Edit a task
- Delete a task
- Toggle task completion

Using multiple state update functions can quickly become messy.

Example with `useState`:

```jsx
function handleAddTask(task) {
  setTasks([...tasks, task]);
}

function handleDeleteTask(taskId) {
  setTasks(tasks.filter((task) => task.id !== taskId));
}

function handleEditTask(updatedTask) {
  setTasks(
    tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
  );
}
```

As the application grows, state logic becomes scattered throughout the component.

---

## The Idea Behind Reducers

Reducers centralize all state update logic into one function.

Instead of:

```jsx
setTasks(...)
setTasks(...)
setTasks(...)
```

We dispatch actions:

```jsx
dispatch({
  type: "added",
  task: newTask,
});
```

The reducer decides how state should change.

---

## Initial State

```jsx
const initialTasks = [
  {
    id: 1,
    text: "Learn React",
    done: false,
  },
  {
    id: 2,
    text: "Practice useReducer",
    done: false,
  },
];
```

---

## Reducer Function

```jsx
function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added": {
      return [
        ...tasks,
        {
          id: action.id,
          text: action.text,
          done: false,
        },
      ];
    }

    case "changed": {
      return tasks.map((task) =>
        task.id === action.task.id ? action.task : task,
      );
    }

    case "deleted": {
      return tasks.filter((task) => task.id !== action.id);
    }

    default: {
      throw Error("Unknown action: " + action.type);
    }
  }
}
```

---

## Using useReducer

```jsx
import { useReducer } from "react";

const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);
```

`useReducer` returns:

- Current state (`tasks`)
- Dispatch function (`dispatch`)

---

## Dispatching Actions

### Add Task

```jsx
dispatch({
  type: "added",
  id: nextId++,
  text: text,
});
```

---

### Update Task

```jsx
dispatch({
  type: "changed",
  task: updatedTask,
});
```

---

### Delete Task

```jsx
dispatch({
  type: "deleted",
  id: taskId,
});
```

---

## Action Structure

Actions are plain JavaScript objects.

Example:

```jsx
{
  type: "added",
  id: 3,
  text: "Learn Reducer"
}
```

The `type` field describes what happened.

---

## Benefits of useReducer

### Centralized Logic

All state updates live in one place.

### Better Readability

Components become easier to understand.

### Easier Debugging

State changes follow predictable actions.

### Scalable Architecture

Perfect for large applications with complex state.

---

## When to Use useReducer

Use `useReducer` when:

- State update logic becomes complex.
- Multiple state updates depend on each other.
- The component contains many event handlers.
- You want centralized state management.

Use `useState` when:

- State is simple.
- Updates are straightforward.

---

## useState vs useReducer

| Feature                   | useState | useReducer |
| ------------------------- | -------- | ---------- |
| Simple state              | ✅       | ✅         |
| Complex state logic       | ❌       | ✅         |
| Centralized updates       | ❌       | ✅         |
| Scalability               | Medium   | High       |
| Readability in large apps | Medium   | High       |

---

## Data Flow

```text
User Action
      ↓
dispatch(action)
      ↓
Reducer Function
      ↓
New State Returned
      ↓
React Re-renders UI
```

---

## Example Project Structure

```text
src/
│
├── App.jsx
├── TaskApp.jsx
├── AddTask.jsx
├── TaskList.jsx
├── Task.jsx
└── tasksReducer.js
```

Moving reducer logic into a separate file keeps components clean.

---

## Key Takeaways

- `useReducer` helps manage complex state.
- Reducers centralize update logic.
- Actions describe what happened.
- Dispatch sends actions to the reducer.
- Reducers return a new state.
- `useReducer` improves scalability and maintainability.

---

## Lesson Completed

✅ Introduced `useReducer`

✅ Extracted state logic into a reducer

✅ Learned actions and dispatch

✅ Centralized state updates

✅ Built a scalable state management pattern
