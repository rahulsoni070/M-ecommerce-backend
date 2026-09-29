const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const initializeDatabase = require("./db");
const productsRouter = require("./routes/products.routes");
const categoriesRouter = require("./routes/categories.routes");
const wishlistRouter = require("./routes/wishlist.routes");
const cartRouter = require("./routes/cart.routes");
const orderRouter = require("./routes/order.routes");
const authRouter = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());

initializeDatabase();

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/cart", cartRouter);
app.use("/api/orders", orderRouter);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});