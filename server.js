const express = require("express");
const path = require("path");

const app = express();

// servește fișierele statice (html, css, js, assets)
app.use(express.static(path.join(__dirname)));

// fallback (important pentru routing)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});