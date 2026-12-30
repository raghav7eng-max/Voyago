const express=require("express");
const router=express.Router();
const signupController=require("../controllers/signup")

router.get("/",(req,res)=>{
    res.render("./listings/signup")
})

router.post("/",signupController.signup);

module.exports=router;