const detectCycle = require("./cycleDetector");
const buildTree = require("./treeBuilder");
const calculateDepth = require("./depthCalculator");

function buildHierarchies(edges) {
  const parentMap = new Map();
  const childToParent = new Map();
  const allNodes = new Set();

  const acceptedEdges = [];

  // Apply multi-parent rule
  for (const edge of edges) {
    const [parent, child] = edge.split("->");

    allNodes.add(parent);
    allNodes.add(child);

    if (childToParent.has(child)) {
      continue;
    }

    childToParent.set(child, parent);
    acceptedEdges.push(edge);

    if (!parentMap.has(parent)) {
      parentMap.set(parent, []);
    }

    parentMap.get(parent).push(child);
  }

  // Ensure every node exists in graph
  for (const node of allNodes) {
    if (!parentMap.has(node)) {
      parentMap.set(node, []);
    }
  }

  // Sort children for deterministic output
  for (const [parent, children] of parentMap.entries()) {
    children.sort();
  }

  // Build connected components ONLY from accepted edges
  const undirected = new Map();

  for (const node of allNodes) {
    undirected.set(node, []);
  }

  for (const edge of acceptedEdges) {
    const [u, v] = edge.split("->");

    undirected.get(u).push(v);
    undirected.get(v).push(u);
  }

  const visited = new Set();
  const groups = [];

  for (const node of [...allNodes].sort()) {
    if (visited.has(node)) continue;

    const stack = [node];
    const component = [];

    visited.add(node);

    while (stack.length) {
      const current = stack.pop();

      component.push(current);

      for (const neighbor of undirected.get(current)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          stack.push(neighbor);
        }
      }
    }

    component.sort();
    groups.push(component);
  }

  const hierarchies = [];

  let totalTrees = 0;
  let totalCycles = 0;

  let largestDepth = -1;
  let largestRoot = "";

  for (const component of groups) {
    const cycleFound =
      detectCycle(component, parentMap);

    const roots = component.filter(
      node => !childToParent.has(node)
    );

    let root;

    if (roots.length > 0) {
      roots.sort();
      root = roots[0];
    } else {
      root = [...component].sort()[0];
    }

    if (cycleFound) {
      totalCycles++;

      hierarchies.push({
        root,
        tree: {},
        has_cycle: true
      });

      continue;
    }

    const treeObj =
      buildTree(root, parentMap);

    const depth =
      calculateDepth(root, parentMap);

    totalTrees++;

    if (
      depth > largestDepth ||
      (
        depth === largestDepth &&
        root < largestRoot
      )
    ) {
      largestDepth = depth;
      largestRoot = root;
    }

    hierarchies.push({
      root,
      tree: treeObj,
      depth
    });
  }

  hierarchies.sort((a, b) =>
    a.root.localeCompare(b.root)
  );

  return {
    hierarchies,
    summary: {
      total_trees: totalTrees,
      total_cycles: totalCycles,
      largest_tree_root:
        largestRoot || ""
    }
  };
}

module.exports = buildHierarchies;