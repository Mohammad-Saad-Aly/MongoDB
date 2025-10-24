import mongoose from "./config.js";
import express from "express";
import UserModel from './models/users/index.js'

const app = express();


app.use(express.json())

app.get("/", (req, res) => {
    res.send(new Date().toString().slice(0, 24));
});

app.post('/users',(req, res)=>{
    const hasnain = new UserModel(req.body)
    hasnain.save();

    res.send('user added successfully.')
})



app.listen(5000, () => {
  console.log("express connected");
});

mongoose.connection.on("open", () => {
  console.log("database connected success");
});

mongoose.connection.on("error", () => {
  console.log("database error");
});
