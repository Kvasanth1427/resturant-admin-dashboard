
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const menuRoutes = require("./routes/menu.routes");
const orderRoutes = require("./routes/order.routes");
const reportRoutes = require("./routes/report.routes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reports", reportRoutes);

app.get("/api/health", (_,res)=>res.json({status:"OK"}));

app.listen(process.env.PORT || 5000, ()=>console.log("Server running"));
