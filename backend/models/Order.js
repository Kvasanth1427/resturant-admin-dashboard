
const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  orderNumber: String,
  items: [{
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref:"MenuItem" },
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  paymentMode: { type:String, default:"CASH" },
  status: { type:String, default:"Pending" },
  tableNumber: Number
},{timestamps:true});

module.exports = mongoose.model("Order", OrderSchema);
