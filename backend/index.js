const express = require("express")
const cors = require ("cors")
const app = express()

app.use(cors())

var username = "ancymaria6023@gmail.com"
var password = "123456"

// for post method we add the below middleware code
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.post("/login",function(req,res){
    if(req.body.username === username && req.body.password === password)
    { 
        res.send(true)
    }
    else{
        res.send(false)
    }
})

app.listen(5000,function(){
    console.log("Server started....")
})