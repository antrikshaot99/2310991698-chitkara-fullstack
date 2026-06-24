import React from "react";

function TreeNode({ name, childrenObj }) {
  return (
    <li>
      <span className="node">{name}</span>

      {Object.keys(childrenObj).length > 0 && (
        <ul>
          {Object.entries(childrenObj).map(
            ([childName, childChildren]) => (
              <TreeNode
                key={childName}
                name={childName}
                childrenObj={childChildren}
              />
            )
          )}
        </ul>
      )}
    </li>
  );
}

export default function TreeView({ tree }) {
  return (
    <div className="tree">
      <ul>
        {Object.entries(tree).map(
          ([root, children]) => (
            <TreeNode
              key={root}
              name={root}
              childrenObj={children}
            />
          )
        )}
      </ul>
    </div>
  );
}