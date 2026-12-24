const express=require("express");
const Treat=require("../models/Treat");
const router=express.Router();

//get all treats
router.get("/",async(req,res,next)=>{
    try{
        const treats=await Treat.find().sort({createdAt:1});
        res.json(treats);
    }catch(err){
        next(err);
    }
});

//get one treat
router.get("/:id",async(req,res,next)=>{
    try{
        const treat=await Treat.findById(req.params.id);
        if(!treat) return res.status(404).json({message:"Treat not found"});
        res.json(treat);
    }catch(err){
        next(err);
    }
});

//create a treat
router.post("/",async(req,res,next)=>{
    try{
        const {name, description, price, emoji, available}=req.body;
        const treat=await Treat.create({name,description, price, emoji, available});
        res.status(201).json(treat);
    }catch(err){
        next(err);
    }
});

//update a treat
router.put("/:id", async(req,res,next)=>{
    try{
        const{name, description, price ,emoji, available}=req.body;
        const treat= await Treat.findByIdAndUpdate(
            req.params.id,
            {name, description, price, emoji, available},
            {returnDocument:"after", runValidators:true}
        );
        if (!treat) return res.status(404).json({message:"Treat not found"});
        res.json(treat);
    }catch(err){
        next(err);
    }
});

//delete 
router.delete("/:id", async (req,res,next)=>{
    try{
        const treat=await Treat.findByIdAndDelete(req.params.id);
        if (!treat) return res.status(404).json({message:"Treat not found"});
        res.json({message: "Treat deleted"});
    }catch(err){
        next(err);
    }
});
module.exports=router;