const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/interviewdb")
.then(()=>
    console.log("Connected to MongoDB")
).catch((err)=>
    console.log("Error connecting to MongoDB:", err)
);

app.get("/", (req,res)=> {
    res.send("Hello ");
});

app.listen(3000, ()=> {
    console.log("Server is running on port 3000");
})