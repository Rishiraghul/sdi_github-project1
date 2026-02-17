const express=reqire('express');
const app=express();
app.use(express.json());
let users=[
    {id:1,name:"A",moblieno:123456789,address:"xyz",age:25},
    {id:2,name:"B",moblieno:987654321,address:"abc",age:30}
]



