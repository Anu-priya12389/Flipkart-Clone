document.addEventListener('DOMContentLoaded', () => {

    // 1. TOP NAV BAR TAB SWITCHER (Flipkart <-> Travel)
    const tabButtons = document.querySelectorAll('.left-tabs .tab-btn');

    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            tabButtons.forEach(btn => btn.classList.remove('active-tab'));
            e.currentTarget.classList.add('active-tab');
        });
    });


    // 2. CATEGORY HIGHLIGHT
    const categoryItems = document.querySelectorAll('.category-item');

    categoryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            categoryItems.forEach(cat => {
                cat.classList.remove('active-cat');
                cat.querySelector('.cat-img').classList.remove('active-ring');
            });

            e.currentTarget.classList.add('active-cat');
            e.currentTarget.querySelector('.cat-img').classList.add('active-ring');
        });
    });


    // 3. DROPDOWN ICON ROTATION
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', (e) => {
            const chevron = e.currentTarget.querySelector('.chevron');
            const isOpen = chevron.style.transform === 'rotate(180deg)';

            chevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
        });
    });


    // 4. SLIDER FUNCTIONALITY
    // ===== AUTO IMAGE SLIDER =====

let currentIndex = 0;
const slides = document.getElementById("slides");
const totalSlides = document.querySelectorAll(".slide").length;

// Show slide
function showSlide(index) {
    currentIndex = index;

    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Auto slide (infinite loop)
function autoSlide() {
    currentIndex++;

    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    }

    showSlide(currentIndex);
}

// Run automatically every 3 seconds
setInterval(autoSlide, 3000);

// OPTIONAL: manual buttons (if you have them)
window.nextSlide = function () {
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
};

window.prevSlide = function () {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    showSlide(currentIndex);
};
});
function openLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

function sendOTP() {
    let input = document.getElementById("loginInput").value;

    if (input === "") {
        alert("Please enter email or mobile number");
    } else {
        alert("OTP sent successfully!");
    }
}

/* CLOSE WHEN CLICK OUTSIDE */
window.onclick = function(event) {
    let modal = document.getElementById("loginModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}
// =====================
// PRODUCT DATA
// =====================
const products = [
    {
        name: "MILTON Brim Water Bottle",
        price: "₹366",
        oldPrice: "₹417",
        discount: "12% Off",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/bottle/4/p/m/690-brim-750-stainless-steel-water-bottle-690-ml-light-green-1-enriched-0-original-imah9244dyxugxrp.jpeg?q=90"
    },
    {
        name: "Samsung Galaxy Phone",
        price: "₹6,999",
        oldPrice: "₹8,999",
        discount: "22% Off",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/mobile/y/o/s/-original-imah2yygx4yzzw3r.jpeg?q=90"
    },
    {
        name: "Toy Car",
        price: "₹999",
        oldPrice: "₹1,499",
        discount: "33% Off",
        image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1"
    },
    {
        name: "Dry Fruits Mix",
        price: "₹499",
        oldPrice: "₹699",
        discount: "28% Off",
        image: "https://rukminim1.flixcart.com/image/312/312/xif0q/edible-nut-dried-fruit/r/m/h/500-mixed-dry-fruits-original-imagzjhgq9vfcw8j.jpeg"
    }
];

// =====================
// CLICK EVENT (IMPORTANT)
// =====================
document.querySelectorAll(".card").forEach((card, index) => {
    card.addEventListener("click", () => {

        // SAVE PRODUCT DATA
        localStorage.setItem("selectedProduct", JSON.stringify(products[index]));

        // REDIRECT TO PRODUCT PAGE
        window.location.href = "product.html";
    });
});
// CLICK EVENT FOR CARDS
document.querySelectorAll(".product-card").forEach((card, index) => {
    card.addEventListener("click", () => {
        let items = [
            "True Wireless",
            "Trimmers",
            "Smart Watches",
            "Wireless Headphones"
        ];
        alert(items[index] + " clicked!");
    });
});

// ARROW BUTTON ACTION
document.querySelector(".arrow-btn").addEventListener("click", () => {
    alert("Scroll to more products!");
});
// Optional interaction (click simulation)
document.querySelectorAll(".footer-col p").forEach(item => {
    item.addEventListener("click", () => {
        console.log(item.innerText + " clicked");
    });
});