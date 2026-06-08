# React 2.1 - Responding to Events

## Overview

In this lesson, we learned how to handle user interactions in React using event handlers. React allows components to respond to events such as button clicks, form inputs, keyboard actions, and more.

---

## Topics Covered

### 1. Adding Event Handlers

Event handlers are functions that run when a specific event occurs.

```jsx
function App() {
  function handleClick() {
    alert("Button clicked!");
  }

  return <button onClick={handleClick}>Click Me</button>;
}
```

---

### 2. Inline Event Handlers

You can also define event handlers directly inside JSX.

```jsx
<button onClick={() => alert("Hello React!")}>Click Me</button>
```

---

### 3. Reading Event Information

React passes an event object to event handlers.

```jsx
function handleClick(event) {
  console.log(event);
  console.log(event.target);
}

<button onClick={handleClick}>Click Me</button>;
```

---

### 4. Passing Event Handlers as Props

Parent components can pass event handler functions to child components.

#### Parent Component

```jsx
function App() {
  function handlePlay() {
    alert("Playing...");
  }

  return <Button onPlay={handlePlay} />;
}
```

#### Child Component

```jsx
function Button({ onPlay }) {
  return <button onClick={onPlay}>Play</button>;
}
```

---

### 5. Event Handler Naming Conventions

React developers commonly use the following naming patterns:

#### Handler Functions

```jsx
function handleClick() {}
function handleSubmit() {}
function handleChange() {}
```

#### Props

```jsx
<Button onClick={handleClick} />
<Button onPlay={handlePlay} />
<Form onSubmit={handleSubmit} />
```

Convention:

- `handleSomething` → Function definition
- `onSomething` → Prop passed to a component

---

### 6. Multiple Event Handlers

```jsx
function App() {
  function handlePlay() {
    alert("Play clicked");
  }

  function handleUpload() {
    alert("Upload clicked");
  }

  return (
    <>
      <button onClick={handlePlay}>Play</button>

      <button onClick={handleUpload}>Upload</button>
    </>
  );
}
```

---

## Common React Events

| Event        | Description          |
| ------------ | -------------------- |
| onClick      | Mouse click          |
| onChange     | Input value changes  |
| onSubmit     | Form submission      |
| onKeyDown    | Keyboard key pressed |
| onMouseEnter | Mouse enters element |
| onMouseLeave | Mouse leaves element |

---

## Best Practices

- Keep event handler functions descriptive.
- Use `handleSomething` naming convention.
- Pass handlers as props for reusable components.
- Avoid calling functions directly inside JSX.

❌ Incorrect

```jsx
<button onClick={handleClick()}>Click</button>
```

✅ Correct

```jsx
<button onClick={handleClick}>Click</button>
```

---

## Key Takeaways

- React responds to user actions through event handlers.
- Event handlers are attached using JSX event attributes.
- Event objects provide details about user interactions.
- Handlers can be passed between components using props.
- Follow React naming conventions for cleaner code.

---

## Lesson Completed

✅ Added event handlers to JSX elements
✅ Responded to button click events
✅ Read event object data
✅ Passed event handlers as props
✅ Learned React event naming conventions
