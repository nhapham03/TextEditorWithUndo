import React, { useState } from "react";

const TextEditor = () => {
  const [text, setText] = useState("");
  const [history, setHistory] = useState([]); // This is our Stack

  // 1. Add Text Operation
  const addCharacter = (char) => {
    const newText = text + char;

    // Push 'ADD' operation to history stack
    const operation = { type: "ADD", char: char };
    setHistory([...history, operation]);

    setText(newText);
  };

  // 2. Delete Text Operation
  const deleteCharacter = () => {
    if (text.length === 0) return;

    const lastChar = text.slice(-1);
    const newText = text.slice(0, -1);

    const operation = { type: "DELETE", char: lastChar };
    setHistory([...history, operation]);

    setText(newText);
  };

  const undo = () => {
    if (history.length === 0) return;

    const newHistory = [...history];
    const lastOp = newHistory.pop();

    if (lastOp.type === "ADD") {
      setText((prev) => prev.slice(0, -1));
    } else if (lastOp.type === "DELETE") {
      setText((prev) => prev + lastOp.char);
    }

    setHistory(newHistory);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Simple Stack Editor</h2>

      {/* Display State */}
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          minHeight: "50px",
          marginBottom: "10px",
          fontSize: "24px",
          backgroundColor: "#f9f9f9",
        }}
      >
        {text || <span style={{ color: "#aaa" }}>Type something...</span>}
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => addCharacter(prompt("Enter a character:"))}>
          Add Char
        </button>
        <button onClick={deleteCharacter}>Delete Last</button>
        <button
          onClick={undo}
          disabled={history.length === 0}
          style={{ fontWeight: "bold", color: "red" }}
        >
          Undo (Stack Size: {history.length})
        </button>
      </div>

      <p>
        <small>
          Note: Using a prompt for "Add Char" to keep the logic focused on the
          stack operations.
        </small>
      </p>
    </div>
  );
};

export default TextEditor;
