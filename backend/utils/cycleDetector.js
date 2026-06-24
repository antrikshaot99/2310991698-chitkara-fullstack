function hasCycleInComponent(component, graph) {

  const visited = new Set();
  const recursion = new Set();

  function dfs(node) {

    visited.add(node);
    recursion.add(node);

    const children =
      graph.get(node) || [];

    for (const child of children) {

      if (!visited.has(child)) {

        if (dfs(child))
          return true;

      } else if (
        recursion.has(child)
      ) {
        return true;
      }
    }

    recursion.delete(node);

    return false;
  }

  for (const node of component) {

    if (!visited.has(node)) {

      if (dfs(node))
        return true;
    }
  }

  return false;
}

module.exports =
  hasCycleInComponent;