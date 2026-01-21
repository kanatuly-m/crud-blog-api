function errorHandler(err,req,res,next){
  if(err.name==="ValidationError"){
    const details=Object.values(err.errors).map(e=>e.message);
    return res.status(400).json({error:"Validation error",details});
  }
  if(err.code===11000){
    return res.status(409).json({error:"Duplicate key error",details:err.keyValue});
  }
  console.error(err);
  return res.status(500).json({error:"Internal server error"});
}
module.exports=errorHandler;
