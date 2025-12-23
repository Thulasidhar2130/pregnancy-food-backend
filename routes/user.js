const express = require("express");
const router = express.Router();

router.post("/calculate-trimester", (req, res) => {
  const { dueDate } = req.body;
  const due = new Date(dueDate);
  const now = new Date();
  const weeksPregnant = 40 - Math.floor((due - now) / (1000 * 60 * 60 * 24 * 7));

  let trimester = "first";
  if (weeksPregnant > 12 && weeksPregnant <= 27) trimester = "second";
  if (weeksPregnant > 27) trimester = "third";

  res.json({ trimester });
});

module.exports = router;
