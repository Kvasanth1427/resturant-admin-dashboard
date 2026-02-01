
const r=require("express").Router();
const Order=require("../models/Order");

r.get("/", async(_,res)=>res.json(await Order.find().populate("items.menuItem")));
r.post("/", async(req,res)=>res.json(await Order.create({...req.body,orderNumber:"ORD-"+Date.now()})));
r.patch("/:id/status", async(req,res)=>res.json(await Order.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true})));
module.exports=r;
