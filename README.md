# React 3.3 - Thinking About UI Declaratively in React

## Overview

In this lesson, we learned how to think about user interfaces declaratively in React. Instead of manually manipulating the UI, we describe different visual states and let React update the interface based on state changes.

We also learned how to analyze UI states, minimize unnecessary state variables, and connect event handlers to trigger state changes.

---

## Topics Covered

### 1. Declarative UI Thinking

React encourages developers to describe **what the UI should look like** for a given state.

Instead of:

```javascript
if (success) {
  showSuccessMessage();
  hideForm();
}
```

We write:

```jsx
{
  isSubmitted ? <SuccessMessage /> : <Form />;
}
```

React automatically updates the UI whenever state changes.

---

## 2. Identify Visual States

Before writing code, analyze all possible UI states.

Example: Search Component

### Possible States

- Empty input
- User typing
- Loading
- Success
- Error

Visual Flow:

```text
Empty
  ↓
Typing
  ↓
Loading
  ↓
Success / Error
```

Each visual state should be represented by React state variables.

---

## 3. Determine the Minimal State

Avoid storing unnecessary information.

❌ Bad Example

```jsx
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [fullName, setFullName] = useState("");
```

Because:

```jsx
fullName = firstName + " " + lastName;
```

can be calculated.

✅ Better

```jsx
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
```

```jsx
const fullName = firstName + " " + lastName;
```

---

## 4. Reacting to User Input

Use state to store user input.

```jsx
const [text, setText] = useState("");
```

```jsx
<input value={text} onChange={(e) => setText(e.target.value)} />
```

React updates the UI automatically when the state changes.

---

## 5. Connecting Event Handlers

Event handlers trigger state updates.

```jsx
function handleClick() {
  setCount(count + 1);
}
```

```jsx
<button onClick={handleClick}>Increment</button>
```

Flow:

```text
User Action
    ↓
Event Handler
    ↓
State Update
    ↓
React Re-render
    ↓
Updated UI
```

---

## 6. Conditional Rendering Based on State

Example:

```jsx
const [isLoggedIn, setIsLoggedIn] = useState(false);
```

```jsx
return (
  <>
    {isLoggedIn ? (
      <h1>Welcome Back!</h1>
    ) : (
      <button onClick={() => setIsLoggedIn(true)}>Login</button>
    )}
  </>
);
```

The UI changes automatically when state changes.

---

## 7. Example: Form Submission

```jsx
import { useState } from "react";

export default function Form() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitted(true);
  }

  if (isSubmitted) {
    return <h1>Thank you!</h1>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Submit</button>
    </form>
  );
}
```

Visual States:

```text
Form Visible
      ↓
User Submits
      ↓
Thank You Message
```

---

## 8. State Structure Guidelines

A good state structure should:

- Avoid redundant state
- Avoid duplicate data
- Avoid contradictory state
- Keep state minimal
- Be easy to update

Example:

❌ Bad

```jsx
const [isLoading, setIsLoading] = useState(false);
const [isLoaded, setIsLoaded] = useState(false);
```

Possible contradiction:

```jsx
isLoading = true;
isLoaded = true;
```

✅ Better

```jsx
const [status, setStatus] = useState("idle");
```

Possible values:

```text
idle
loading
success
error
```

---

## Best Practices

✅ Think about UI states before coding

✅ Keep state minimal

✅ Derive values instead of storing them

✅ Use event handlers to update state

✅ Let React control UI rendering

❌ Don't manually manipulate the DOM

❌ Don't store calculated values unnecessarily

❌ Don't create duplicate state variables

---

## Key Takeaways

- React is declarative, not imperative.
- UI should be driven by state.
- Analyze all visual states before coding.
- Keep state minimal and avoid redundancy.
- Event handlers trigger state updates.
- React automatically re-renders the UI when state changes.

---

## Lesson Completed

✅ Learned declarative UI thinking

✅ Analyzed visual states

✅ Finalized React state structure

✅ Connected event handlers

✅ Built responsive UI using state

✅ Reduced unnecessary state variables
