const VALID_PATTERN = /^[A-Z]->[A-Z]$/;

function validateEntries(data) {
  const invalidEntries = [];
  const validEdges = [];

  for (let item of data) {
    item = item.trim();

    if (!VALID_PATTERN.test(item)) {
      invalidEntries.push(item);
      continue;
    }

    const [parent, child] = item.split("->");

    if (parent === child) {
      invalidEntries.push(item);
      continue;
    }

    validEdges.push(item);
  }

  return {
    validEdges,
    invalidEntries
  };
}

module.exports = validateEntries;