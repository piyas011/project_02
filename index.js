import express from "express";
import "dotenv/config";
const app = express();
const PORT = process.env.PORT;

const users = [
  {
    name: "piyas ahmed ",
    email: "apiyas221@gmail.com",
    phone: "01319560698",
  },
];

app.get("/", (req, res) => {
  res.send(users);
});

app.listen(PORT, () => {
  console.log(`server running on PORT ${PORT}`);
});
