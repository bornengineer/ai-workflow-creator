// databaseNode.js
import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

export const DatabaseNode = ({ id, data }) => {
  const [query, setQuery] = useState(data.query || "SELECT * FROM users");

  const handles = [
    { type: "target", position: Position.Left, id: `${id}-params` },
    { type: "source", position: Position.Right, id: `${id}-result` },
  ];

  return (
    <BaseNode id={id} label="Database" handles={handles}>
      <label>
        Query:
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ height: "60px" }}
        />
      </label>
    </BaseNode>
  );
};
