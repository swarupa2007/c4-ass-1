const express=require('express');
const app=express();
const PORT=3000;
app.get('/',(req,res)=>{
    res.json({
        message:"welcome to our API",
        status:"Active",
        timestamp:new Date(),
    });
});
app.get('/movies',(req,res)=>{
    const moviesList=[
        {id:1,name:"Bahubali",hero:"Prabhas"},
        {id:2,name:"RRR",hero:"Ram charan and NTR"},
        {id:7,name:"SitaRamam",hero:"DQ"}
    ];
    res.json(moviesList);
});
app.get('/books/:id',(req,res)=>
{
    const bookId=req.params.id;
    res.json({
        requestedBookId:bookId,
        category:"Motivation",
        inStock:true,
        tags:["Available languages: English,telugu","new arrivals"]

    });
});
app.listen(PORT,()=>{
    console.log(`JSON server is running at the http://localhost:${PORT}`);
});
