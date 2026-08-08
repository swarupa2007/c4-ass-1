const express=require('express');
const app=express();
const PORT=3000;
app.get('/',(req,res)=>{
    res.send('<h1>Welcome to my webpage!!</h1><p>You are in the home page</p><p>How is your day?? </p>');
});
app.get('/about',(req,res)=>{
    res.send('This sever was built by c4 as a learning exercise for Express.js');
});
app.get('/api/status',(req,res)=>{
    res.json({
    active:true,
    version: "7.0.0",
    message: "Hello the server is good and responding!"
});
});
app.listen(PORT,()=>{
    console.log(`Success!Server is running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server.');
});
