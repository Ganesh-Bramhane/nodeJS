const User = require('./models/User');

const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect("mongodb+srv://ganesh992315:ganesh9923@cluster0.cbncioy.mongodb.net/?appName=Cluster0")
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




app.post("/users", async (req, res) => {
    const user = new User(req.body);
    const result = await user.save();
    res.send(result);
});

//get method
app.get("/users", async (req, res)=>{
    const users = await User.find();
    res.send(users);
})

//delete method
app.delete("/users/:id", async (req, res)=>{
    const result = await User.deleteOne({_id: req.params.id});
    res.send(result);
})