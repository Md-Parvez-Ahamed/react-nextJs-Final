# React 3.13 - Three Steps to Consolidate State Logic with a Reducer

## Overview

In this lesson, we learned how to move state update logic from `useState` into a `reducer` using `useReducer`.

As components become more complex, event handlers often contain a lot of state update logic. Reducers help centralize that logic, making components easier to read, maintain, and scale.

---

## What is a Reducer?

A reducer is a function that receives:

1. The current state
2. An action object

and returns the next state.

```jsx
function reducer(state, action) {
  // return new state
}
```

Reducer functions must be:

- Pure functions
- Predictable
- Free of side effects
- Immutable

---

## The Three Steps

### Step 1: Move State Logic into a Reducer

Before:

```jsx
function handleAddTask(text) {
  setTasks([
    ...tasks,
    {
      id: nextId++,
      text,
      done: false,
    },
  ]);
}

function handleDeleteTask(id) {
  setTasks(tasks.filter((task) => task.id !== id));
}
```

After:

```jsx
function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [
        ...tasks,
        {
          id: action.id,
          text: action.text,
          done: false,
        },
      ];

    case "deleted":
      return tasks.filter((task) => task.id !== action.id);

    default:
      throw Error("Unknown action: " + action.type);
  }
}
```

The reducer now contains all state update logic.

---

## Step 2: Replace useState with useReducer

Before:

```jsx
const [tasks, setTasks] = useState(initialTasks);
```

After:

```jsx
const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);
```

`useReducer` returns:

- State (`tasks`)
- Dispatch function (`dispatch`)

---

## Step 3: Dispatch Actions from Event Handlers

Before:

```jsx
setTasks(tasks.filter((task) => task.id !== id));
```

After:

```jsx
dispatch({
  type: "deleted",
  id: id,
});
```

Another example:

```jsx
dispatch({
  type: "added",
  id: nextId++,
  text: text,
});
```

Event handlers now describe **what happened** rather than **how state changes**.

---

## Reducer Example

```jsx
function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [
        ...tasks,
        {
          id: action.id,
          text: action.text,
          done: false,
        },
      ];

    case "changed":
      return tasks.map((task) =>
        task.id === action.task.id ? action.task : task,
      );

    case "deleted":
      return tasks.filter((task) => task.id !== action.id);

    default:
      throw Error("Unknown action: " + action.type);
  }
}
```

---

## Action Objects

Actions are plain JavaScript objects describing an event.

Example:

```jsx
{
  type: "added",
  id: 3,
  text: "Learn useReducer"
}
```

The `type` field is required.

Common action types:

- `added`
- `changed`
- `deleted`
- `updated`
- `reset`

---

## Data Flow

```text
User Event
    ↓
dispatch(action)
    ↓
Reducer
    ↓
New State
    ↓
React Re-render
```

---

## Why Use Reducers?

### Centralized Logic

All state transitions live in one place.

### Cleaner Components

Components focus on rendering UI.

### Easier Debugging

Every state change is triggered by an action.

### Better Scalability

Large applications become easier to manage.

---

## useState vs useReducer

| Feature           | useState | useReducer |
| ----------------- | -------- | ---------- |
| Simple state      | ✅       | ✅         |
| Complex updates   | ❌       | ✅         |
| Centralized logic | ❌       | ✅         |
| Scalability       | Medium   | High       |

---

## Best Practices

✅ Keep reducers pure

✅ Return new state objects

✅ Use descriptive action names

✅ Use `switch` statements for actions

❌ Never mutate state

```jsx
tasks.push(newTask);
return tasks;
```

✅ Correct:

```jsx
return [...tasks, newTask];
```

---

## Key Takeaways

- Reducers centralize state logic.
- `useReducer` replaces complex `useState` logic.
- Actions describe what happened.
- Dispatch sends actions to the reducer.
- Reducers return the next state.
- Reducers make large applications easier to maintain.

---

## Lesson Completed

✅ Learned what a reducer is

✅ Moved state logic into a reducer

✅ Replaced `useState` with `useReducer`

✅ Dispatched actions from event handlers

✅ Built scalable state management patterns
