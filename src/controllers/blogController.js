const mongoose=require("mongoose");
const Blog=require("../models/Blog");
exports.createBlog=async(req,res,next)=>{
  try{
    const{title,body,author}=req.body;
    if(!title||!body)return res.status(400).json({error:"Title and body are required"});
    const blog=await Blog.create({title,body,author});
    return res.status(201).json(blog);
  }catch(err){
    next(err);
  }
};
exports.getAllBlogs=async(req,res,next)=>{
  try{
    const blogs=await Blog.find().sort({createdAt:-1});
    return res.json(blogs);
  }catch(err){
    next(err);
  }
};
exports.getBlogById=async(req,res,next)=>{
  try{
    const{id}=req.params;
    if(!mongoose.isValidObjectId(id))return res.status(400).json({error:"Invalid blog id"});
    const blog=await Blog.findById(id);
    if(!blog)return res.status(404).json({error:"Blog not found"});
    return res.json(blog);
  }catch(err){
    next(err);
  }
};
exports.updateBlog=async(req,res,next)=>{
  try{
    const{id}=req.params;
    if(!mongoose.isValidObjectId(id))return res.status(400).json({error:"Invalid blog id"});
    const updated=await Blog.findByIdAndUpdate(id,req.body,{new:true,runValidators:true});
    if(!updated)return res.status(404).json({error:"Blog not found"});
    return res.json(updated);
  }catch(err){
    next(err);
  }
};
exports.deleteBlog=async(req,res,next)=>{
  try{
    const{id}=req.params;
    if(!mongoose.isValidObjectId(id))return res.status(400).json({error:"Invalid blog id"});
    const deleted=await Blog.findByIdAndDelete(id);
    if(!deleted)return res.status(404).json({error:"Blog not found"});
    return res.json({message:"Blog deleted successfully"});
  }catch(err){
    next(err);
  }
};
