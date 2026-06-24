function buildTree(node, graph) {

  const children =
    [...(graph.get(node) || [])]
      .sort();

  const result = {};

  const childObject = {};

  for (const child of children) {

    Object.assign(
      childObject,
      buildTree(child, graph)
    );
  }

  result[node] = childObject;

  return result;
}

module.exports = buildTree;