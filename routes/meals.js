const express = require("express");
const router = express.Router();

const meals = {
  first: [{ name: "Vegetable Khichdi", benefit: "Easy digestion" }],
  second: [{ name: "Ragi Dosa", benefit: "High calcium & iron" }],
  third: [{ name: "Chapati & Dal", benefit: "High fiber" }]
};

router.get("/:trimester", (req, res) => {
  res.json(meals[req.params.trimester] || []);
});

module.exports = router;
