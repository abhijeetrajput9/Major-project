const express = require("express");

const app = express();
const path = require("path");


// // require modal and chat.js file 
const listing = require("./models/listing.js");

const mongoose = require('mongoose');

main()
    .then(() => console.log("connecction succesfully "))
    .catch(err => console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

// for access id in res.body 
app.use(express.urlencoded({ extended:true }));


// index route 
app.get("/listings", async (req, res) => {
    const alllisting = await listing.find({});
    // console.log(alllisting);
    res.render("listings/index.ejs", { alllisting });
});

//render form for create route 
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs");
});

// show route 
app.get("/listings/:id", async (req,res)=>{
            let {id} =req.params ;
            const Listing = await listing.findById(id);
            console.log(Listing);
            res.render("listings/show.ejs",{Listing});
});

// create route
app.post("/listings", async (req,res)=>{
    const newListing = new listing(req.body);
    console.log(req.body);
    await newListing.save();
    res.redirect("/listings");
});

// app.get("/testListing", async (req,res) =>{
//     let sampleListing = new Listing({
//         title:"my New Villa ",
//         description:" buy the beach ",
//         price:120000,
//         location : " Calangute, Goa ",
//         country: "India",
//     } );
//     await sampleListing.save();
//     console.log(" sample was saved ");
//     res.send("successfull testing ");
// });

app.get("/",(req,res)=>{
    res.send(" root is working ") ;
});

app.listen(3000,()=>{
    console.log("server is wroking ");
});

