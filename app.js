
const express=require("express");
const app=express();
const mongoose=require("mongoose");
const methodoverride=require("method-override");
app.set("view engine","ejs");
const path=require("path");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname,"public")));
const listing=require("./models/listings.js");
app.use(express.urlencoded({extended:true}));
app.use(methodoverride("_method"));
const ejsmate=require("ejs-mate");
app.engine("ejs",ejsmate);

let mongo_url="mongodb://127.0.0.1:27017/airbnb";

async function main(){
    await mongoose.connect(mongo_url);
}
main().then((res)=>{
    console.log("Database finally connected to server.!!");
}) .catch((err)=>{
    console.log(err);
});

/*app.get("/testlisting",async(req,res)=>{
    let samplelisting = new listing({
        title:"Royal Villa",
        description:"villa in the middle of mountains",
        price:2000,
        location:"Manali",
        country:"India"
    });
    await samplelisting.save()
    .then((res)=>{
        console.log("Sample Data saved");
        console.log(res);
    })
    .catch((err)=>{
        console.log(err);
    });
    res.send("Listing saved");
});*/


//get req to view all the listings
app.get("/listings",async(req,res)=>{
    const all_listings=await listing.find({});
    res.render("home.ejs",{all_listings});
});

//get Req to create a new post
app.get("/new",(req,res)=>{
    res.render("newlisting.ejs");
});

//Post req to create a new listing
app.post("/listings",async (req,res)=>{
    let newlisting=new listing(req.body.listing);
    await newlisting.save().then((res)=>{
        console.log(res);
        console.log("Lisitng saved");
    }) .catch((err)=>{
        console.log(err);
    });
    res.redirect("/listings");
});

//get req to show a specific lisitng 
app.get("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    const showlist=await listing.findById(id);
    console.log(showlist);
    res.render("show.ejs",{showlist});
});

//get req to open the edit form
app.get("/listings/:id/edit",async(req,res)=>{
    let {id}=req.params;
    let edit_list=await listing.findById(id);
    res.render("edit.ejs",{edit_list});
});

//put req to finally update the listing
app.put("/listings/:id",async (req,res)=>{
    let { id } = req.params;
    await listing.findByIdAndUpdate(id,{...req.body.listing}) 
    .then((res)=>{
        console.log("updated info");
    }) .catch((err)=>{
        console.log(err);
    });
    res.redirect(`/listings/${id}`);
});

//delete a specific listing
app.delete("/listings/:id",async (req,res)=>{
    let {id}=req.params;
    let dellisting=await listing.findByIdAndDelete(id);
    console.log("listing deleted-",dellisting);
    res.redirect("/listings");
});

app.get("/",(req,res)=>{
    res.send("Hii I am root.");
});

app.listen(8080,()=>{
    console.log("App is litening on the port 8080");
});