import express from "express";

const app = express();

app.get("/home", (req, res) => {
  res.send("welcome home ");
});

app.listen(3000, () => {
  console.log("server is successfully running on port on 3000");
});
