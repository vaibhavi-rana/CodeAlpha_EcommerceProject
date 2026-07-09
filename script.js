const products= [
{
id:1,
name:"Laptop",
price:50000
},
{
id:2,
name:"Mobile",
price:20000
 }
];

const productDiv= document.getElementById("products");

products.forEach(product=>{
productDiv.innerHTML+=`
<div class="product">
<h3>${product.name}</h3>
<p>Price:${product.price}</p>
<button onclick="addToCart(${product.id})">
Add To Cart
</button>
</div>
` ;
});

function addToCart(id){
alert("Product added to cart");

let cart=JSON.parse(localStorage.getItem("cart"))||[];

const selectedProduct =products.find(p=>p.id===id);

cart.push(selectedProduct);

localStorage.setItem("cart",JSON.stringify(cart));
}
