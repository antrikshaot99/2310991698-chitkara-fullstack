const express = require("express");

const validateEntries = require("../utils/validator");
const removeDuplicates = require("../utils/removeDuplicates");

const buildHierarchies = require("../utils/hierarchyBuilder");

const router = express.Router();

router.post("/", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        error: "data must be an array"
      });
    }

    const { validEdges, invalidEntries } =
      validateEntries(data);

    const {
      uniqueEdges,
      duplicateEdges
    } = removeDuplicates(validEdges);

    const result =
      buildHierarchies(uniqueEdges);

    res.json({
      user_id: "Antriksh_26012005",
      email_id: "antriksh1698.be23@chitkara.edu.in",
      college_roll_number: "2310991698",

      hierarchies: result.hierarchies,

      invalid_entries: invalidEntries,

      duplicate_edges: duplicateEdges,

      summary: result.summary
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;