
const r=require("express").Router();
const Order=require("../models/Order");

r.get("/top-selling-items", async(_,res)=>{
 const d=await Order.aggregate([
  {$unwind:"$items"},
  {$group:{_id:"$items.menuItem",totalSold:{$sum:"$items.quantity"}}},
  {$lookup:{from:"menuitems",localField:"_id",foreignField:"_id",as:"item"}},
  {$unwind:"$item"},
  {$limit:5}
 ]);
 res.json(d);
});
module.exports=r;
