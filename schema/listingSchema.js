const mongoose=require("mongoose");
const Review=require("./reviewSchema");

const listingSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
        minlength:[4,"Title must contain minimum 4 characters"],
        maxlength:[200,"Title must not exceed 200 charcters"]
    },
    description:{
        type:String,
        required:true,
        trim:true,
        maxlength:500,
        minlength:50
    },
    image:{
        type:String,
        default:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
        set:(v)=>v?.trim()===""?"https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80":v
    },
    price:{
        type:Number,
        required:true,
        min:[1,"Please enter a valid price."]
    },
    location:{
        type:String,
        required:true,
        trim:true,
    },
    country:{
        type:String,
        required:true,
        trim:true,
    },
    reviews:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Review"
    }],
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
    ,
    created_at:{
        type:Date,
        default:Date.now
    }
})

const Listing=mongoose.model("Listing",listingSchema);

module.exports=Listing;