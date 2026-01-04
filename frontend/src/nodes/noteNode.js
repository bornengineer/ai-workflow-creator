// noteNode.js
import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data.note || "This is a note");

  // Notes usually don't have handles, but let's add them so it can be part of the flow graph strictly speaking, or loop-through
  const handles = [
    { type: "target", position: Position.Left, id: `${id}-in` },
    { type: "source", position: Position.Right, id: `${id}-out` },
  ];

  return (
    <BaseNode
      id={id}
      label="Note"
      handles={handles}
      style={{ backgroundColor: "#fff9c4", border: "1px solid #fbc02d" }}
    >
      <label style={{ color: "#333" }}>
        Content:
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{
            backgroundColor: "transparent",
            border: "none",
            color: "#333",
            resize: "none",
          }}
        />
      </label>
    </BaseNode>
  );
};
