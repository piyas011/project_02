import express from "express";
const app = express();
const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.send({ massage: "server is running on port 8000" });
});

app.listen(PORT, () => {
  console.log(`server running on PORT ${PORT}`);
});
