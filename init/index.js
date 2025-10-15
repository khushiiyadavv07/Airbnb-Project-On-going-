const mongoose=require("mongoose");
const {data}=require("./data.js");
const listing=require("../models/listings.js");

let mongo_url="mongodb://127.0.0.1:27017/airbnb";

async function main(){
    await mongoose.connect(mongo_url);
}
main().then((res)=>{
    console.log("Database finally connected to server.!!");
}) .catch((err)=>{
    console.log(err);
});

const initdb = async ()=>{
    await listing.deleteMany({});
    await listing.insertMany(data);
    console.log("Data was initialised");
}
initdb();