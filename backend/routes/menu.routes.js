
const r = require("express").Router();
const Menu = require("../models/MenuItem");

r.get("/", async (_,res)=>res.json(await Menu.find()));
r.get("/search", async (req,res)=>res.json(await Menu.find({$text:{$search:req.query.q||""}})));
r.patch("/:id/availability", async (req,res)=>{
 const m=await Menu.findById(req.params.id);
 m.isAvailable=!m.isAvailable;
 await m.save();
 res.json(m);
});
module.exports=r;
