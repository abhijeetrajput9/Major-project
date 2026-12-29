const express = require("express");

const app = express();
const path = require("path");

// // require modal and chat.js file 
const Listing = require("./models/listing.js");

const mongoose = require('mongoose');

main()
    .then(() => console.log("connecction succesfully "))
    .catch(err => console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

app.get("/testListing", async (req,res) =>{
    let sampleListing = new Listing({
        title:"my New Villa ",
        description:" buy the beach ",
        price:120000,
        location : " Calangute, Goa ",
        country: "India",
    } );

    await sampleListing.save();
    console.log(" sample was saved ");
    res.send("successfull testing ");

}) ;

app.get("/",(req,res)=>{
    res.send(" root is working ") ;
});

app.listen(3000,()=>{
    console.log("server is wroking ");
})