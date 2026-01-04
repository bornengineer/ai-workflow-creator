// filterNode.js
import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

export const FilterNode = ({ id, data }) => {
  const [filterText, setFilterText] = useState(data.filterText || "");

  const handles = [
    { type: "target", position: Position.Left, id: `${id}-input` },
    { type: "source", position: Position.Right, id: `${id}-passed` },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-failed`,
      style: { top: "70%" },
    },
  ];

  return (
    <BaseNode id={id} label="Filter" handles={handles}>
      <label>
        Condition:
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Contains..."
        />
      </label>
      <div style={{ fontSize: "10px", color: "#888" }}>
        Top output if true, bottom if false.
      </div>
    </BaseNode>
  );
};
