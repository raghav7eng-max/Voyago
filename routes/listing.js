const express=require("express");
const router=express.Router();
const ListingSchemaValidation=require("../SchemaValidation/list");
const ExpressError=require("../ExpressError/ExpressError")
const isAuthenticated=require("../middlewares/auth");
const isOwner=require("../middlewares/editAuth");
const listingController=require("../controllers/listings");


const validateSchema=(req,res,next)=>{
    let result =ListingSchemaValidation.validate(req.body);
    if(result.error){
        throw new ExpressError(400,result.error.message)
    }
    next();
}

router.route("/new")
.get(isAuthenticated,listingController.new)
.post(isAuthenticated,validateSchema,listingController.postNew);

router.route("/edit/:id")
.get(isAuthenticated,isOwner,listingController.edit)
.put(isAuthenticated,isOwner,validateSchema,listingController.postEdit)

router.get("/",listingController.index);
router.get("/:id",listingController.show)
router.delete("/delete/:id",isAuthenticated,isOwner,listingController.deleteListing)



module.exports=router;