const User=require("../schema/userSchema")

module.exports.signup=async(req,res)=>{
    let {username,email,password}=req.body;

    let user=new User({
        username,
        email
    })
    let registeredUser=await User.register(user,password);
    req.login(registeredUser,(err)=>{
        if(err){
            req.flash("error","Failed to login");
            return next(err);
        }
        req.flash("success","Welcome to VOYAGO!")
        res.redirect("/listings");
    })
    
}