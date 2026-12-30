

module.exports.login=async(req,res)=>{
    req.flash("success","Welcome back to VOYAGO!")
    res.redirect(res.locals.rUrl);
}