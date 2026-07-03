// =======================================
// SHOP EASE - TASK 3
// =======================================

// Welcome Alert
window.onload = function () {

    alert("Welcome to ShopEase - Professional E-Commerce Website");

    fetchProducts();

};

// =======================================
// SHOP NOW BUTTON
// =======================================
function showMessage() {

    alert("🎉 Welcome to ShopEase! Enjoy Shopping.");

    document.getElementById("products").scrollIntoView({

        behavior: "smooth"

    });

}

// =======================================
// FETCH PRODUCTS FROM API
// =======================================

async function fetchProducts() {

    const loader = document.getElementById("loader");
    const container = document.getElementById("productContainer");

    try {

        const response = await fetch("https://fakestoreapi.com/products");

        const products = await response.json();

        loader.style.display = "none";

        container.innerHTML = "";

        products.slice(0,8).forEach(product => {

            container.innerHTML += `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.title}">
                    <h3>${product.title}</h3>
                    <p class="price">₹${Math.round(product.price * 90)}</p>
                    <button onclick="addCart('${product.title}')">
                        Buy Now
                    </button>
                </div>
            `;

        });

    }

    catch(error){

        loader.innerHTML = "Unable to Load Products";

        console.log(error);

    }

}
// =======================================
// ADD TO CART
// =======================================

function addCart(product){

    alert("🛒 " + product + " added to cart successfully!");

}

// =======================================
// CONTACT FORM
// =======================================

document.getElementById("contactForm").addEventListener("submit",function(event){

event.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let message=document.getElementById("message").value.trim();

if(name=="" || email=="" || message==""){

alert("Please fill all fields");

return;

}

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){

alert("Enter Valid Email");

return;

}

alert("✅ Thank you! Your message has been sent successfully.");
this.reset();

});

// =======================================
// SHOPPING LIST
// =======================================

function addTask(){

let input=document.getElementById("taskInput");

let list=document.getElementById("taskList");

if(input.value.trim()==""){

alert("Enter Product Name");

return;

}

let li=document.createElement("li");

li.innerHTML=`
${input.value}

<button onclick="removeTask(this)">

Delete

</button>

`;

list.appendChild(li);

input.value="";

}

// =======================================
// DELETE PRODUCT
// =======================================

function removeTask(button){

button.parentElement.remove();

}
// ================================
// Smooth Scroll Animation
// ================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach((section) => {

    observer.observe(section);

});
// ================================
// Navbar Shadow
// ================================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});