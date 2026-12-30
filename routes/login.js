const express=require("express");
const router=express.Router();
const User=require("../schema/userSchema");
const passport=require("passport");
const redirect=require("../middlewares/redirectUrl");
const loginController=require("../controllers/login");
router.get("/",(req,res)=>{
    res.render("./listings/login");
})
router.post("/", redirect,passport.authenticate('local', {failureFlash:true , failureRedirect: '/login'}),loginController.login);
module.exports=router;