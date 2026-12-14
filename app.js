const express = require("express")

const app =express()

app.get("/",(req,res)=>{
    res.send("This is the Dashboard")
})
app.listen(2000,()=>{
    console.log("connected")
})