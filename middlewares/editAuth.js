const listingModel=require("../schema/listingSchema");
async function editAuth(req,res,next){
    let {id}=req.params;
    let ownData=await listingModel.findById(id).populate("owner");
    if(!(ownData.owner._id.equals(req.user._id))){
        req.flash("error","Access Denied");
        return res.redirect(`/listings/${id}`)
    }
    next();


}

module.exports=editAuth;