const express = require("express")

const app = express()

app.get('/',(req,res)=>{
    res.send("hello world")
})
app.get('/about',(req,res)=>{
    res.send("Ram ram jii")
})

app.listen(3000)
