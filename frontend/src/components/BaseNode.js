// BaseNode.js
import { Handle, Position } from "reactflow";

export const BaseNode = ({
  id,
  label,
  children,
  handles = [],
  style = {},
  className = "",
}) => {
  return (
    <div className={`base-node ${className}`} style={style}>
      {handles.map((handle, idx) => (
        <Handle
          key={handle.id || `${id}-handle-${idx}`}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
          isConnectable={handle.isConnectable}
        />
      ))}
      <div className="base-node-header">
        <span>{label}</span>
      </div>
      <div className="base-node-content">{children}</div>
    </div>
  );
};
