// transformNode.js
import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

export const TransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(
    data.transformType || "Uppercase"
  );

  const handles = [
    { type: "target", position: Position.Left, id: `${id}-input` },
    { type: "source", position: Position.Right, id: `${id}-output` },
  ];

  return (
    <BaseNode id={id} label="Transform" handles={handles}>
      <label>
        Type:
        <select
          value={transformType}
          onChange={(e) => setTransformType(e.target.value)}
        >
          <option value="Uppercase">Uppercase</option>
          <option value="Lowercase">Lowercase</option>
          <option value="JsonParse">JSON Parse</option>
          <option value="JsonStringify">JSON Stringify</option>
        </select>
      </label>
    </BaseNode>
  );
};
