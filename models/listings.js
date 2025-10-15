const mongoose=require("mongoose");
const listingschema=new mongoose.Schema({
    title : {
        type:String,
        required:true
    },
    description:String,
    image:{
        filename:{
            type:String
        },
        url:{
            type:String,
            default:"https://images.unsplash.com/photo-1759776037670-8290e9bf0524?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDM1fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D",
            set : (v) => v === "" 
            ? "https://images.unsplash.com/photo-1759776037670-8290e9bf0524?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDM1fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D":v,
        }  
    },
    price:Number,
    location:String,
    country:String,
});
const listing=mongoose.model("listing",listingschema);
module.exports=listing;