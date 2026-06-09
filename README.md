# React 2.7 - Queueing a Series of State Updates

## Overview

In this lesson, we learned how React handles multiple state updates. React batches state updates and processes them after the event handler finishes executing. Understanding this behavior helps us write predictable and efficient state management logic.

---

## Topics Covered

### 1. React Batches State Updates

React waits until all code inside an event handler has finished running before processing state updates.

```jsx
function Counter() {
  const [number, setNumber] = useState(0);

  return (
    <button
      onClick={() => {
        setNumber(number + 1);
        setNumber(number + 1);
        setNumber(number + 1);
      }}
    >
      +3
    </button>
  );
}
```

### Result

Even though `setNumber()` is called three times, the counter only increases by **1**.

This happens because each call uses the same snapshot of `number`.

---

## State as a Snapshot

Inside a render, state values are fixed.

```jsx
setNumber(number + 1);
setNumber(number + 1);
setNumber(number + 1);
```

React interprets this as:

```jsx
setNumber(0 + 1);
setNumber(0 + 1);
setNumber(0 + 1);
```

Final result:

```jsx
number = 1;
```

---

## Using Updater Functions

To apply multiple updates to the same state variable, use an updater function.

```jsx
function Counter() {
  const [number, setNumber] = useState(0);

  return (
    <button
      onClick={() => {
        setNumber((n) => n + 1);
        setNumber((n) => n + 1);
        setNumber((n) => n + 1);
      }}
    >
      +3
    </button>
  );
}
```

### Result

```jsx
0 → 1 → 2 → 3
```

The counter increases by **3** as expected.

---

## How React Processes the Queue

React stores updater functions in a queue.

```jsx
setNumber((n) => n + 1);
setNumber((n) => n + 1);
setNumber((n) => n + 1);
```

Processing:

```text
0 → 1
1 → 2
2 → 3
```

Final state:

```text
3
```

---

## Mixing Direct Values and Updater Functions

Example:

```jsx
onClick={() => {
  setNumber(number + 5);
  setNumber(n => n + 1);
}}
```

If `number` is `0`:

```text
setNumber(5)
setNumber(n => n + 1)
```

Result:

```text
6
```

React processes them in order.

---

## Why React Batches Updates

Batching provides several benefits:

- Improves performance
- Reduces unnecessary re-renders
- Keeps UI updates consistent
- Makes applications more efficient

---

## Best Practices

### Use updater functions when:

- The next state depends on the previous state
- Multiple updates occur in the same event handler

✅ Recommended

```jsx
setCount((c) => c + 1);
```

❌ Avoid when updating multiple times

```jsx
setCount(count + 1);
```

---

## Key Takeaways

- React batches state updates for better performance.
- State values behave like snapshots during a render.
- Multiple direct updates use the same state value.
- Updater functions process updates sequentially.
- Use updater functions whenever new state depends on previous state.

---

## Example

```jsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>{count}</h1>

      <button
        onClick={() => {
          setCount((c) => c + 1);
          setCount((c) => c + 1);
          setCount((c) => c + 1);
        }}
      >
        Increase by 3
      </button>
    </>
  );
}
```

---

## Lesson Completed

✅ Learned React batching
✅ Understood state snapshots
✅ Used updater functions
✅ Queued multiple state updates
✅ Improved state management skills
