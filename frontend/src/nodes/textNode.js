// textNode.js

import { useState, useEffect, useRef } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [handles, setHandles] = useState([]);
  const textareaRef = useRef(null);

  // for auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"; // Reset height to recalculate
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  useEffect(() => {
    const variableRegex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = [...currText.matchAll(variableRegex)];
    const variables = [...new Set(matches.map((m) => m[1]))]; // for Unique variables

    const newHandles = [
      ...variables.map((varName) => ({
        type: "target",
        position: Position.Left,
        id: `${id}-${varName}`,
        style: { top: `${(variables.indexOf(varName) + 1) * 20}px` },
      })),
      { type: "source", position: Position.Right, id: `${id}-output` },
    ];

    // Improve positioning to be more robust
    const totalInputHandles = variables.length;

    // update handles with proper positioning
    const positionedHandles = newHandles.map((h, i) => {
      if (h.type === "target") {
        return {
          ...h,
          style: { top: `${30 + i * 25}px` },
          id: `${id}-${h.id.split("-").pop()}`,
        };
      }
      return h;
    });

    setHandles(positionedHandles);
  }, [currText, id]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      label="Text"
      handles={handles}
      style={{ height: "auto", minHeight: "100px" }}
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          style={{
            resize: "none",
            overflow: "hidden",
            minHeight: "40px",
            width: "100%",
            boxSizing: "border-box",
          }}
        />
      </label>
    </BaseNode>
  );
};
