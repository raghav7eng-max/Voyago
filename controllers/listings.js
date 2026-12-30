const listingModel=require("../schema/listingSchema")
const reviewModel=require("../schema/reviewSchema")
const ExpressError=require("../ExpressError/ExpressError")


module.exports.index=async(req,res)=>{
    let data=await listingModel.find();
    res.render("./listings/index.ejs",{data});
}
module.exports.new=(req,res)=>{
    res.render("./listings/new.ejs");
}

module.exports.edit=async(req,res)=>{
    let {id}=req.params;
    let data=await listingModel.findById(id);
    if(!data){
        throw new ExpressError(404,"Data not found");
    }
    res.render("./listings/edit.ejs",{data});
}
module.exports.show=async(req,res)=>{
    let {id}=req.params;
    let data=await listingModel.findById(id).populate({path:"reviews",populate:{
        path:"author"
    }}).populate("owner")
    if(!data){
        throw new ExpressError(404,"Data not found");
    }
    
    res.render("./listings/show.ejs",{data});
}
module.exports.postNew=async(req,res)=>{
    let {title,description,image,price,location,country}=req.body;
    
    let listing=new listingModel({
        title,
        description,
        image,
        price,
        location,
        country,
        owner:req.user
    });
    await listing.save()
    
        req.flash("success","Listing added successsfully")
    
    res.redirect("/listings");
}
module.exports.postEdit=async(req,res)=>{
    let {id}=req.params;
    let data=req.body;
    await listingModel.findByIdAndUpdate(id,data,{runValidators:true});
    req.flash("success","Listing updated.")
    res.redirect(`/listings/${id}`);
}
module.exports.deleteListing=async(req,res)=>{
    let {id}=req.params;
    let data= await listingModel.findById(id).populate("reviews");
    for(let rev of data.reviews){
        if(rev)
        await reviewModel.findByIdAndDelete(rev._id);
    }
    await listingModel.findByIdAndDelete(id);
    req.flash("success","Listing Deleted.")
    res.redirect("/listings");
}
