var express=require('express');
var app=express();
app.get('/greeting',function(req,resp){// '/' represents the root url of the website
    resp.send("hello from api");
});
app.get('/square/:n',function(req,resp){
    var n=Number(req.params.n);
    resp.send(`the square of ${n} is: ${n*n}`)
});
app.get('/addition/:a/:b',function(req,resp){
    var a=Number(req.params.a);
    var b=Number(req.params.b);
    resp.send(`the sum of ${a} and ${b} is: ${a+b}`);
});
app.get('/time',function(req,resp){
    var time=new Date().toLocaleTimeString();
    resp.send("The current time is: " + time);
});
app.get('/date',function(req,resp){
    var date=new Date().toLocaleDateString();
    resp.send("The current date is: " + date);
});
app.listen(5000,()=>{
    console.log("server running on port 5000");
});