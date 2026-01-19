const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect()

app.get("/", (req,res)=> {
    res.send("Hello ");
});

app.listen(3000, ()=> {
    console.log("Server is running on port 3000");
})