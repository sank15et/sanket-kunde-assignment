const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const salesRouter = require("./routes/sales");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Retail Sales API is running");
});

app.use("/api/sales", salesRouter);

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
