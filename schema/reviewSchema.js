const { required } = require("joi");
const mongoose=require("mongoose");





const reviewSchema=new mongoose.Schema({
    comment:{
        type:String,
        trim:true,
        maxlength:500,
        required:true
    },
    rating:{
        type:Number,
        min:1,
        max:5,
        required:true
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
    ,
    created_at:{
        type:Date,
        default:Date.now
    }
})

const Review=mongoose.model("Review",reviewSchema);

module.exports=Review;