const express=require("express");
const cors=require("cors");
const path=require("path");
const routes=require("./routes/blogRoutes");
const errorHandler=require("./middleware/errorHandler");

const app=express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname,"..","public")));

app.get("/",(req,res)=>
  res.sendFile(path.join(__dirname,"views","index.html"))
);

app.use("/api",routes);

app.use("/api",(req,res)=>
  res.status(404).json({error:"Route not found"})
);

app.use(errorHandler);

module.exports=app;
