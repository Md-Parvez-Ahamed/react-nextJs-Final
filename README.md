# React 1.10 - Rendering Lists

## Overview

In this lesson, we learned how to render dynamic lists in React using JavaScript array methods such as `map()` and `filter()`. We also explored the importance of the `key` prop when rendering lists.

---

## Topics Covered

### 1. Rendering Lists with `map()`

The `map()` method is used to transform an array into a list of JSX elements.

```jsx
const fruits = ["Apple", "Banana", "Mango"];

function App() {
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}
```

---

### 2. Rendering Objects from an Array

```jsx
const people = [
  {
    id: 1,
    name: "Abdus Salam",
    profession: "Physicist",
  },
  {
    id: 2,
    name: "Marie Curie",
    profession: "Chemist",
  },
];
```

```jsx
{
  people.map((person) => (
    <div key={person.id}>
      <h2>{person.name}</h2>
      <p>{person.profession}</p>
    </div>
  ));
}
```

---

### 3. Filtering Data with `filter()`

```jsx
const chemists = people.filter((person) => person.profession === "Chemist");
```

---

### 4. Combining `filter()` and `map()`

```jsx
<ul>
  {people
    .filter((person) => person.profession === "Chemist")
    .map((person) => (
      <li key={person.id}>{person.name}</li>
    ))}
</ul>
```

---

## Understanding Keys

React uses keys to identify which items have changed, been added, or removed.

### Recommended

```jsx
key={person.id}
```

### Avoid When Possible

```jsx
key = { index };
```

Using unique IDs improves performance and prevents rendering issues.

---

## Key Takeaways

- Use `map()` to render arrays as JSX.
- Use `filter()` to select specific items.
- Combine `filter()` and `map()` for efficient rendering.
- Always provide a unique `key` prop.
- Dynamic list rendering is a fundamental React skill.

---

## Lesson Completed

✅ Learned `map()` for rendering lists
✅ Learned `filter()` for selecting data
✅ Understood the purpose of React keys
✅ Built dynamic UI from arrays
