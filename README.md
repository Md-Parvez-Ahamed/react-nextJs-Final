# React 3.4 - Choosing the State Structure: Group Related State

## Overview

In this lesson, we learned how to design a better state structure in React by grouping related state variables together. A well-structured state makes components easier to understand, maintain, and update.

React recommends organizing state in a way that avoids duplication, contradictions, and unnecessary complexity.

---

## Why State Structure Matters

Poorly structured state can lead to:

- More code
- Difficult updates
- Inconsistent UI
- Bugs caused by duplicated data

A good state structure makes state updates predictable and easier to manage.

---

## 1. Group Related State

If two or more state variables always change together, consider combining them into a single state object.

### Separate State Variables

```jsx
const [x, setX] = useState(0);
const [y, setY] = useState(0);
```

Updating both values requires multiple state updates.

---

### Grouped State

```jsx
const [position, setPosition] = useState({
  x: 0,
  y: 0,
});
```

Now both values belong to the same object.

Updating:

```jsx
setPosition({
  x: 100,
  y: 200,
});
```

---

## Example: Moving a Dot

```jsx
import { useState } from "react";

export default function MovingDot() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  return (
    <div
      onPointerMove={(e) => {
        setPosition({
          x: e.clientX,
          y: e.clientY,
        });
      }}
    >
      <div
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      />
    </div>
  );
}
```

The `x` and `y` coordinates are related, so storing them together makes sense.

---

## 2. When to Group State

### Good Candidates

Related data that:

- Changes together
- Represents one concept
- Belongs to the same entity

Example:

```jsx
const [person, setPerson] = useState({
  firstName: "",
  lastName: "",
  email: "",
});
```

All fields describe a single person.

---

## 3. When Not to Group State

If values are unrelated, keep them separate.

```jsx
const [theme, setTheme] = useState("light");
const [count, setCount] = useState(0);
```

These represent different concerns and do not need to be grouped.

---

## 4. Updating Grouped State

Because React state is immutable, use the spread operator.

```jsx
setPerson({
  ...person,
  firstName: "John",
});
```

React creates a new object instead of modifying the existing one.

---

## 5. Benefits of Grouping Related State

### Better Organization

```jsx
person.firstName;
person.lastName;
person.email;
```

instead of:

```jsx
firstName;
lastName;
email;
```

---

### Easier Updates

```jsx
setPerson({
  ...person,
  email: "john@example.com",
});
```

---

### Improved Readability

State reflects the real-world structure of your data.

---

## Avoid Contradictory State

❌ Bad Example

```jsx
const [isSending, setIsSending] = useState(false);
const [isSent, setIsSent] = useState(false);
```

Possible invalid state:

```text
isSending = true
isSent = true
```

---

✅ Better

```jsx
const [status, setStatus] = useState("typing");
```

Possible values:

```text
typing
sending
sent
```

This prevents impossible combinations.

---

## Best Practices

✅ Group related state variables

✅ Keep unrelated state separate

✅ Use objects for related data

✅ Update state immutably

✅ Structure state to match your UI

❌ Don't duplicate state

❌ Don't create contradictory state

❌ Don't overcomplicate state structures

---

## Key Takeaways

- Related state should be grouped together.
- Objects are useful for storing related values.
- Grouping improves readability and maintainability.
- Use the spread operator when updating object state.
- Keep unrelated state separate.
- Design state to reflect real-world relationships.

---

## Lesson Completed

✅ Learned how to group related state

✅ Improved state organization

✅ Used object-based state structures

✅ Avoided contradictory state

✅ Followed React state design principles
