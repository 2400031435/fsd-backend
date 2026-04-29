import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
  origin: "https://2400031435.github.io"
}));

app.use(express.json());

// ✅ Sample API route
app.get("/api/users", (req, res) => {
  res.json([
    { name: "John" },
    { name: "Alice" }
  ]);
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});