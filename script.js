"use strict";
/* ========================================= */
/* FUTURE STORE MAIN JAVASCRIPT */
/* ========================================= */

console.log("FUTURE STORE ACTIVE");

/* ========================================= */
/* LOADER */
/* ========================================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.remove();

        }, 800);

    }, 1800);

});

/* ========================================= */
/* NAVBAR SCROLL EFFECT */
/* ========================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background =
        "rgba(5,8,22,0.85)";

        navbar.style.boxShadow =
        "0 0 30px rgba(124,77,255,0.2)";

    }

    else{

        navbar.style.background =
        "rgba(255,255,255,0.05)";

        navbar.style.boxShadow =
        "none";

    }

});

/* ========================================= */
/* MOBILE MENU */
/* ========================================= */

const menuToggle =
document.querySelector(".menu-toggle");

const navLinks =
document.querySelector(".nav-links");

if(menuToggle){

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

/* ========================================= */
/* PARTICLE ENGINE */
/* ========================================= */

for(let i = 0; i < 60; i++){

    const particle =
    document.createElement("div");

    particle.classList.add("particle");

    document.body.appendChild(particle);

    particle.style.position = "fixed";

    particle.style.width = "4px";
    particle.style.height = "4px";

    particle.style.borderRadius = "50%";

    particle.style.background =
    "#7c4dff";

    particle.style.left =
    Math.random() * 100 + "vw";

    particle.style.top =
    Math.random() * 100 + "vh";

    particle.style.opacity =
    Math.random();

    particle.style.pointerEvents =
    "none";

    particle.style.zIndex = "-1";

    particle.style.boxShadow =
    "0 0 20px #7c4dff";

    animateParticle(particle);

}

/* ========================================= */
/* PARTICLE MOVEMENT */
/* ========================================= */

function animateParticle(particle){

    let positionY =
    parseFloat(particle.style.top);

    setInterval(() => {

        positionY -= 0.1;

        if(positionY < -10){

            positionY = 110;

            particle.style.left =
            Math.random() * 100 + "vw";

        }

        particle.style.top =
        positionY + "vh";

    }, 30);

}

/* ========================================= */
/* PRODUCT CARD 3D EFFECT */
/* ========================================= */

const cards =
document.querySelectorAll(
".product-card, .category-card"
);

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const rotateY =
        ((x / rect.width) - 0.5) * 20;

        const rotateX =
        ((y / rect.height) - 0.5) * -20;

        card.style.transform = `
        rotateY(${rotateY}deg)
        rotateX(${rotateX}deg)
        translateY(-10px)
        scale(1.02)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "rotateY(0deg) rotateX(0deg)";

    });

});

/* ========================================= */
/* ADD TO CART SYSTEM */
/* ========================================= */

const cartButtons =
document.querySelectorAll(
".product-card button"
);

let cartNumber = 0;

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartNumber++;

        button.innerHTML =
        "Added ✓";

        button.style.background =
        "#00d084";

        setTimeout(() => {

            button.innerHTML =
            "Add To Cart";

            button.style.background =
            "";

        }, 2000);

        console.log(
        "Cart Items:",
        cartNumber
        );

    });

});

/* ========================================= */
/* HERO FLOAT EFFECT */
/* ========================================= */

const heroImage =
document.querySelector(".main-headphone");

document.addEventListener("mousemove", (e) => {

    if(heroImage){

        const x =
        (window.innerWidth / 2 - e.pageX) / 40;

        const y =
        (window.innerHeight / 2 - e.pageY) / 40;

        heroImage.style.transform = `
        translateX(${x}px)
        translateY(${y}px)
        `;

    }

});

/* ========================================= */
/* SCROLL REVEAL */
/* ========================================= */

const revealItems =
document.querySelectorAll(
".category-card, .product-card"
);

function revealOnScroll(){

    revealItems.forEach(item => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        item.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){

            item.style.opacity = "1";

            item.style.transform =
            "translateY(0px)";

            item.style.transition =
            "1s ease";

        }

        else{

            item.style.opacity = "0";

            item.style.transform =
            "translateY(60px)";

        }

    });

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

/* ========================================= */
/* AI ASSISTANT */
/* ========================================= */

const aiInput =
document.querySelector(
".ai-assistant input"
);

const aiBody =
document.querySelector(
".ai-body"
);

if(aiInput){

    aiInput.addEventListener("keypress", (e) => {

        if(e.key === "Enter"){

            const text =
            aiInput.value.toLowerCase();

            if(text.includes("hello")){

                aiBody.innerHTML =
                "Hello 👋 Welcome to Future Store.";

            }

            else if(text.includes("price")){

                aiBody.innerHTML =
                "Our premium products range from $80 to $500.";

            }

            else if(text.includes("shipping")){

                aiBody.innerHTML =
                "Worldwide shipping available 🚀";

            }

            else{

                aiBody.innerHTML =
                "AI Assistant is processing your request...";

            }

            aiInput.value = "";

        }

    });

}

/* ========================================= */
/* GLOWING MOUSE EFFECT */
/* ========================================= */

const glow =
document.createElement("div");

document.body.appendChild(glow);

glow.style.position = "fixed";
glow.style.width = "300px";
glow.style.height = "300px";
glow.style.borderRadius = "50%";

glow.style.background =
"radial-gradient(circle, rgba(124,77,255,0.25), transparent 70%)";

glow.style.pointerEvents = "none";
glow.style.zIndex = "-1";

document.addEventListener("mousemove", (e) => {

    glow.style.left =
    e.clientX - 150 + "px";

    glow.style.top =
    e.clientY - 150 + "px";

});

/* ========================================= */
/* FUTURE STORE READY */
/* ========================================= */

console.log("ALL SYSTEMS ONLINE");/* ========================================= */
/* SHOPPING CART SYSTEM */
/* ========================================= */

const cartIcon =
document.querySelector(".cart-icon");

const cartSidebar =
document.querySelector(".cart-sidebar");

const closeCart =
document.querySelector(".close-cart");

const cartItemsContainer =
document.querySelector(".cart-items");

const cartCount =
document.querySelector(".cart-count");

const cartTotal =
document.querySelector(".cart-total");

let total = 0;
let count = 0;

/* ========================================= */
/* OPEN CART */
/* ========================================= */

if(cartIcon){

    cartIcon.addEventListener("click", () => {

        cartSidebar.classList.add("active");

    });

}

if(closeCart){

    closeCart.addEventListener("click", () => {

        cartSidebar.classList.remove("active");

    });

}

/* ========================================= */
/* ADD TO CART */
/* ========================================= */

const addButtons =
document.querySelectorAll(
".product-card button"
);

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card =
        button.parentElement;

        const image =
        card.querySelector("img").src;

        const title =
        card.querySelector("h3").innerText;

        const price =
        card.querySelector("p").innerText;

        /* CREATE ITEM */

        const cartItem =
        document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `

            <img src="${image}">

            <div class="cart-item-info">

                <h4>${title}</h4>

                <p>${price}</p>

            </div>

        `;

        cartItemsContainer.appendChild(
            cartItem
        );

        /* UPDATE COUNT */

        count++;

        cartCount.innerText = count;

        /* UPDATE TOTAL */

        total += parseInt(
            price.replace("$","")
        );

        cartTotal.innerText =
        "$" + total;

    });

})
/* ========================================= */
/* ORDER VIEW BUTTON */
/* ========================================= */

const viewButtons =
document.querySelectorAll(".view-btn");

viewButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert(
        "Customer Order:\\n\\nProduct purchased successfully.\\nShipping Status: In Transit 🚚"
        );

    });

});
/* ========================================= */
/* ORDER MODAL SYSTEM */
/* ========================================= */

const modal =
document.querySelector(".order-modal");

const viewBtns =
document.querySelectorAll(".view-btn");

const closeModal =
document.querySelector(".close-modal");

viewBtns.forEach(button => {

    button.addEventListener("click", () => {

        modal.classList.add("active");

    });

});

if(closeModal){

    closeModal.addEventListener("click", () => {

        modal.classList.remove("active");

    });

}

/* ========================================= */
/* ACCEPT BUTTON */
/* ========================================= */

const acceptBtn =
document.querySelector(".accept-btn");

if(acceptBtn){

    acceptBtn.addEventListener("click", () => {

        alert("Order Accepted ✅");

    });

}

/* ========================================= */
/* REJECT BUTTON */
/* ========================================= */

const rejectBtn =
document.querySelector(".reject-btn");

if(rejectBtn){

    rejectBtn.addEventListener("click", () => {

        alert("Order Rejected ❌");

    });

}

/* ========================================= */
/* DELETE BUTTON */
/* ========================================= */

const deleteBtn =
document.querySelector(".delete-btn");

if(deleteBtn){

    deleteBtn.addEventListener("click", () => {

        alert("Order Deleted 🗑️");

    });

}
