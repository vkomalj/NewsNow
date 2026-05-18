// src/server.ts
import "dotenv/config";
import app from "./app";

// 1. Ensure PORT has a fallback value if process.env.PORT is missing
const PORT = Number(process.env.PORT) || 5000;

// 2. Explicitly listen on '0.0.0.0'
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on 0.0.0.0:${PORT}`);
});
