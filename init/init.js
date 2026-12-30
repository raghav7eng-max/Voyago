const {data}=require("./data");
const listingModel=require("../schema/listingSchema");

listingModel.insertMany(data)
.then(()=>{
    console.log("Data saved successfully");
})
.catch(()=>{
    console.log("Failed to connect to DB");
})

