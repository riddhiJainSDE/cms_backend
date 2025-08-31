import express from "express";
import cors from "cors";
import helmet from "helmet";
import productsRouter from "./routes/products.js";

const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json());

app.use("/api/products", productsRouter);

app.get("/", (req, res) => {
  res.send("✅ Products API is running");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
