const express = require("express");

let router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    users: [
      { id: 1, name: "omar", age: 12 },
      { id: 2, name: "ali", age: 22 },
    ],
  });
});

module.exports = router;
