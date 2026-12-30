module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
            req.flash("error","Failed to logout.");
            return next(err);
        }else{
            req.flash("success","Logged out successfully.");
            res.redirect("/listings");
        }
    })
}