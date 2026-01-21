const express=require("express");
const router=express.Router();
const c=require("../controllers/blogController");
router.post("/blogs",c.createBlog);
router.get("/blogs",c.getAllBlogs);
router.get("/blogs/:id",c.getBlogById);
router.put("/blogs/:id",c.updateBlog);
router.delete("/blogs/:id",c.deleteBlog);
module.exports=router;
