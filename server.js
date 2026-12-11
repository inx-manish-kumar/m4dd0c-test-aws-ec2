const express = require("express");

const app = express();
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Server is up"
  })
})
app.listen(4000, () => console.log("Listening on PORT 4000"))
