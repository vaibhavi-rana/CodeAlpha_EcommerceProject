const express=require("express");
const fs=require("fs");

const app=express();
const port=3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/register",(req,res)=>{
const product=JSON.parse(fs.readFileSync("./data/products.json"));
res.json(products);
});

app.post("/api/register",(req,res)=>{
let users=JSON.parse(fs.readFileSync("./data/users.json"));

const newUser={
id:users.length+1,
name:req.body.name,
email:req.body.email,
password:req.body.password
};

users.push(newUser);

fs.writeFileSync("./data/users.json",JSON.stringify(users,null,2));

res.json({message:"Registration successful"});
});

app.post("/api/login",(req,res)=>{
let users=JSON.parse(fs.readFileSync("./data/users.json"));

const user=users.find(
u=>u.email===req.body.email&&
u.password===req.body.password
);

if(user){
res.json({message:"Login Successfully"});
}else{
res.status(401).json({message:"Invalid email or password"});
}
});

app.post("/api/orders",(req,res)=>{
let orders=JSON.parse(fs.readFileSync("./data/orders.json"));

const newOrder={
orderId:orders.length+1,
products:req.body.products,
totalPrice:req.body.totalPrice,
status:"Placed"
};

order.push(newOrder);

fs.writeFileSync("./data/order.json",JSON.stringify(orders,null,2));

res.json({message:"order placed successfully"});
});

app.listen(port,()=>{
console.log(`Server running at http://localhost:${port}`);
});

