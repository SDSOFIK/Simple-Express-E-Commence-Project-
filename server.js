const express = require("express");
require("dotenv").config();
const app = express();

const PORT = process.env.PORT || 5000;

app.get("/", (req, res)=>{
    res.send("Wellcom to sd tach")
});

app.get("/home", (req , res)=>{
    res.send("wellcom home")
})


app.listen(PORT , ()=>{
    console.log("server running http://localhost:" + PORT);

});