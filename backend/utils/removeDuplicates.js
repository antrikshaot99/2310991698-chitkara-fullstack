function removeDuplicates(edges) {
  const seen = new Set();

  const uniqueEdges = [];

  const duplicateEdges = [];

  for (const edge of edges) {
    if (!seen.has(edge)) {
      seen.add(edge);
      uniqueEdges.push(edge);
    } else {
      if (!duplicateEdges.includes(edge)) {
        duplicateEdges.push(edge);
      }
    }
  }

  return {
    uniqueEdges,
    duplicateEdges
  };
}

module.exports = removeDuplicates;