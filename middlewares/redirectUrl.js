function redirectUrl(req,res,next){
    if(req.session.url){
        res.locals.rUrl=req.session.url;

    }else{
        res.locals.rUrl="/listings";
    }
    next();
}

module.exports=redirectUrl