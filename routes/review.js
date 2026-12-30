const express=require("express");
const router = express.Router({ mergeParams: true });
const reviewSchemaValidation=require("../SchemaValidation/rev")
const ExpressError=require("../ExpressError/ExpressError")
const isAuthenticated=require("../middlewares/auth");
const reviewController=require("../controllers/review");

const validateReviewSchema=(req,res,next)=>{
    let result =reviewSchemaValidation.validate(req.body);
    if(result.error){
        throw new ExpressError(400,result.error.message)
    }
    next();
}

router.post("/",isAuthenticated,validateReviewSchema,reviewController.postReview)

router.delete("/:revid",isAuthenticated,reviewController.deleteReview);

module.exports=router;