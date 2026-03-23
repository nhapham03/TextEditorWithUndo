# Simple Stack Text Editor

A minimal text editor built in React that demonstrates how a **Stack** data structure powers undo functionality.

## How It Works

Every action (add or delete) gets pushed onto a history stack. When you hit Undo, it pops the last operation off the stack and reverses it.

```
Add "H"   → stack: [{ type: "ADD", char: "H" }]
Add "i"   → stack: [{ type: "ADD", char: "H" }, { type: "ADD", char: "i" }]
Undo      → pops "ADD i" → text goes back to "H"
```

## Features

- **Add Character** — adds a character to the text
- **Delete Last** — removes the last character
- **Undo** — reverses the last action using the stack

## Data Structure

Uses a **Stack** (LIFO — Last In, First Out) stored as a React state array.

| Operation   | Method                    | Time Complexity |
| ----------- | ------------------------- | --------------- |
| Push action | `[...history, operation]` | O(1)            |
| Pop action  | `newHistory.pop()`        | O(1)            |
