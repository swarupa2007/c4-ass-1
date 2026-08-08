const express=require('express');
const app=express();
const PORT=3000;
app.get('/user/:id',(req,res)=>{
    const userId = req.params.id;
    res.send(`<h1>User Profile</h1><p>Hello! <strong>${userId}</strong></p>`);
});
app.get('/trains/:from/:to',(req,res)=>{
    const {from,to}=req.params;
    res.send(`Searching for the trains departing from <b>${from}</b> arriving at <b>${to} </b>.`);
    });
    app.get('/search',(req,res)=>{
       const category=req.query.category;
    const sort=req.query.sort;
res.json({
    message:"Search results",
    FiteringBy:category||"None",
    SortingBy:sort||"Default"
});
 });
 app.listen(PORT,()=>{
console.log(`Dynamic server running at http://localhost:${PORT}`);
});

