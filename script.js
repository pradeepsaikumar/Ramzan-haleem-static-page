
let cart = [];
let total = 0;

function toggleMenu(){
    document.getElementById("navLinks").classList.toggle("active");
}

function scrollToMenu(){
    document.getElementById("menu").scrollIntoView({behavior:"smooth"});
}


function changeQty(btn, value){

    const card = btn.closest(".card");
    const name = card.querySelector("h3").innerText;
    const price = parseInt(card.querySelector("p").innerText.replace("₹",""));
    const qtySpan = btn.parentElement.querySelector("span");

    let qty = parseInt(qtySpan.innerText);
    qty += value;

    if(qty < 0) return;

    qtySpan.innerText = qty;

    let item = cart.find(i => i.name === name);

    const image = card.querySelector("img").getAttribute("src"); // ⭐ important

    if(item){
        item.qty = qty;
        if(item.qty === 0){
            cart = cart.filter(i => i.name !== name);
        }
    } 
    else if(qty > 0){
        cart.push({
            name: name,
            price: price,
            qty: qty,
            image: image   // ⭐ ensure this is defined
        });
    }
    updateCart();
}

function updateCart(){

    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";
    total = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.qty;

        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}" class="cart-img">

            <div class="cart-details">
                <strong>${item.name}</strong>
                <p>₹${item.price}</p>

                <div class="cart-qty">
                    <button onclick="changeCartQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeCartQty(${index}, 1)">+</button>
                </div>
            </div>
        </div>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("cart-count").innerText =
        cart.reduce((sum,i)=> sum + i.qty, 0);
}


function removeItem(index){
    cart.splice(index,1);
    updateCart();
}

function clearCart(){
    cart = [];
    updateCart();
}

function openCart(){
    document.getElementById("cartSidebar").classList.add("active");
    document.getElementById("overlay").classList.add("active");
}

function closeCart(){
    document.getElementById("cartSidebar").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
}
function resetMenuQuantities(){
    syncMenuWithCart();
}


function changeCartQty(index, value){

    cart[index].qty += value;

    if(cart[index].qty <= 0){
        cart.splice(index,1);
    }

    updateCart();
    syncMenuWithCart();
}

function syncMenuWithCart(){

    document.querySelectorAll(".card").forEach(card=>{

        const name = card.querySelector("h3").innerText;
        const qtySpan = card.querySelector(".qty-box span");

        const item = cart.find(i => i.name === name);

        qtySpan.innerText = item ? item.qty : 0;
    });
}



/* ESC key */
document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){
        closeCart();
        closePayment();
        closeLogin();
    }
});

function openPayment(){

    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("paymentModal").style.display = "flex";
}

function closePayment(){
    document.getElementById("paymentModal").style.display = "none";
}

function confirmPayment(){

    const selected = document.querySelector('input[name="payment"]:checked');

    if(!selected){
        alert("Please select a payment method!");
        return;
    }

    alert("Payment Successful via " + selected.value + " 🎉");

    cart = [];
    updateCart();
    resetMenuQuantities();   // ⭐ Important line added

    closePayment();
    closeCart();
}

function openLogin(){
    document.getElementById("loginModal").style.display = "flex";
}

function closeLogin(){
    document.getElementById("loginModal").style.display = "none";
}

function validateLogin(){

    const user = document.getElementById("loginUser").value.trim();
    const pass = document.getElementById("loginPass").value.trim();

    const userError = document.getElementById("userError");
    const passError = document.getElementById("passError");

    userError.innerText = "";
    passError.innerText = "";

    let valid = true;

    if(user.length < 3){
        userError.innerText = "Username must be at least 3 characters";
        valid = false;
    }

    if(pass.length < 6){
        passError.innerText = "Password must be at least 6 characters";
        valid = false;
    }

    if(valid){
        alert("Login Successful!");
        closeLogin();
    }
}

document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    nameError.innerText = "";
    emailError.innerText = "";
    messageError.innerText = "";

    let valid = true;

    const nameRegex = /^[A-Za-z ]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === ""){
        nameError.innerText = "Please enter your name";
        valid = false;
    } else if(!nameRegex.test(name)){
        nameError.innerText = "Name should contain only letters";
        valid = false;
    }

    if(email === ""){
        emailError.innerText = "Please enter your email";
        valid = false;
    } else if(!emailRegex.test(email)){
        emailError.innerText = "Invalid email format";
        valid = false;
    }

    if(message === ""){
        messageError.innerText = "Please enter your message";
        valid = false;
    }

    if(valid){
        alert("Message Sent Successfully!");
        document.getElementById("contactForm").reset();
    }
});

["name","email","message"].forEach(id=>{
    document.getElementById(id).addEventListener("input", ()=>{
        document.getElementById(id+"Error").innerText="";
    });
});
