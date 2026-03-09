let cart=0;

function addCart(){
cart++;
document.getElementById("cart-count").innerText=cart;
alert("Item added to cart");
}

document.getElementById("search").addEventListener("keyup",function(){

let filter=this.value.toLowerCase();
let products=document.querySelectorAll(".product");

products.forEach(p=>{
let text=p.innerText.toLowerCase();
p.style.display=text.includes(filter)?"block":"none";
});

});