require("dotenv").config();
const express = require("express");
const cors = require("cors");

const analyzeRoute = require("./routes/analyze");
const grammarCheckRoute = require("./routes/grammarCheck");
const spellCheckRoute = require("./routes/spellCheck");

const app = express();
const PORT = process.env.PORT || 5000;
app.use(
  cors({
    origin: "*", // for now OK
  })
);
app.use(express.json());

app.use("/api/analyze", analyzeRoute);
app.use("/api/grammarcheck", grammarCheckRoute);
app.use("/api/spellcheck", spellCheckRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
