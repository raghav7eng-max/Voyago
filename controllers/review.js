const listingModel=require("../schema/listingSchema")
const reviewModel=require("../schema/reviewSchema")
const ExpressError=require("../ExpressError/ExpressError")


module.exports.postReview=async(req,res)=>{
    let {id}=req.params;
    let {rating,comment}=req.body;
    let author=req.user
    let list=await listingModel.findById(id);
    let rev=new reviewModel({
        rating,
        comment,
        author
    });
    list.reviews.push(rev);
    
    await rev.save();
    await list.save();
    req.flash("success","Review Added.")
    res.redirect(`/listings/${id}`);
}

module.exports.deleteReview=async(req,res)=>{
    let {id,revid}=req.params
    let rev=await reviewModel.findById(revid).populate("author");
    console.log(rev);
    if(!(req.user && req.user._id.equals(rev.author._id))){
        req.flash("error","Access Denied");
        return res.redirect(`/listings/${id}`)
    }
    await listingModel.findByIdAndUpdate(id,{$pull:{reviews:revid}});
    await reviewModel.findByIdAndDelete(revid);
    req.flash("success","Review Deleted.")
    res.redirect(`/listings/${id}`);
}