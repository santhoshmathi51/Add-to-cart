const btncart=document.querySelector('#cart-icon');
const cart=document.querySelector(".cart");
const btnclose=document.querySelector(".close");

btncart.addEventListener('click',()=>{
    cart.classList.add("cart-active")
});

btnclose.addEventListener('click',()=>{
    cart.classList.remove("cart-active")
});

document.addEventListener('DOMContentLoaded',loadfood);

function loadfood(){

    loadcontent();
}

function loadcontent(){
    // remove food item from cart
    let btnremove=document.querySelectorAll('.trash');
    btnremove.forEach((btn)=>{
        btn.addEventListener('click',removeitem)
    });

    //cart product item change event

     let btncount=document.querySelectorAll('.cart-quantity');
    btncount.forEach((input)=>{
        input.addEventListener('change',changeqty)
    });

    //product cart

    let cartbtn=document.querySelectorAll('#cart-icon');
    cartbtn.forEach((btn)=>{
        btn.addEventListener("click",addcart);
    });

    // update total

    updatetotal();

}

// remove item

function removeitem(){
    if(confirm("Are you Sure to remove the food")){
        let tittle=this.parentElement.querySelector('.cart-food-title').innerHTML;
        itemlist=itemlist.filter(el=>el.tittle!=tittle);
         this.parentElement.remove();
         loadcontent();
    }
   
}

//change qty

function changeqty(){
    if(isNaN(this.value) || (this.value<1))
    {
        this.value=1;
    }
    loadcontent();
}

let itemlist=[];

// add cart

function addcart(){
   let food=this.parentElement;
   let tittle=food.querySelector(".food-tittle").innerHTML;
   let fd_price=food.querySelector(".food-price").innerHTML;
   let fd_image=food.querySelector(".pic2").src;
//    console.log(fd_image);
//    console.log(tittle);
//    console.log(fd_price);

let newproduct={tittle,fd_price,fd_image};

// check product already exsit in cart
if( itemlist.find((el)=>el.tittle==newproduct.tittle))
{
    alert("Product Already added in cart");
    return;
}
else{
    itemlist.push(newproduct);
}
let newproductElement=productcartelement(tittle,fd_price,fd_image);
let element=document.createElement('div');
element.innerHTML=newproductElement;

let basket=document.querySelector('.cart-content');
   basket.append(element);

    loadcontent();

}


//create cart element to cart

function productcartelement(tittle,fd_price,fd_image)
{
    return `
     <div class="cart-box">
                        <img src="${fd_image}" alt="" class="cart-img">
                        <div class="detail-box">
                            <div class="cart-food-title">${tittle}</div>
                            <div class="price-box">
                                <div class="cart-price">${fd_price}</div>
                                <div class="cart-amt">${fd_price}</div>
                            </div>
                            <input type="number" value="1" class="cart-quantity">
                        </div>
                        <ion-icon name="trash" class="trash"></ion-icon>
                    </div>`
}


// function update total

function updatetotal(){
 const cartitem=document.querySelectorAll(".cart-box");
 const totalvalue=document.querySelector(".total-price");

 let total=0;

 cartitem.forEach(product=>{
    let priceelement=product.querySelector(".cart-price");
    let price=parseFloat(priceelement.innerHTML.replace("Rs.",""));
    let qty=product.querySelector('.cart-quantity').value;
    total+=(price*qty);
    product.querySelector(".cart-amt").innerHTML="RS."+price*qty;
 });
 totalvalue.innerHTML='Rs.'+total;

 // add product count in cart icon

 let cartcount=document.querySelector(".card_count");
 let count=itemlist.length;
 cartcount.innerHTML=count;

 if(count==0)
 {
    cartcount.style.display='none';
 }
 else{
    cartcount.style.display='block';
 }
}