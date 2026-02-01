
const mongoose = require("mongoose");

const MenuItemSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  ingredients: [String],
  isAvailable: { type: Boolean, default: true }
},{timestamps:true});

MenuItemSchema.index({ name:"text", ingredients:"text" });
module.exports = mongoose.model("MenuItem", MenuItemSchema);
