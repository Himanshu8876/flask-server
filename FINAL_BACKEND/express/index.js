const express = require("express");
const app = express();

let port = 3000;

app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
});

// app.use((req,res)=>{
//     console.log("request send");
//     res.send("This is the basic resond");
// })
app.get("/",(req,res)=>{
    res.send("This is the apple");
})

app.get("/apple",(req,res)=>{
    res.send("This is the apple");
})

app.get("/:username",(req,res)=>{
    console.log(req.params);
    res.send("hello i am root")
})

app.get("/search",(req,res)=>{
    console.log(req.query);
    res.send("no result found");
})
