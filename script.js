// 1. Filter Logic
const filterButtons = document.querySelectorAll(".menu ul li");
const galleryItems = document.querySelectorAll(".item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Remove 'active' class from all buttons
        document.querySelector(".menu ul li.active").classList.remove("active");
        // Add 'active' class to clicked button
        button.classList.add("active");

        let filterValue = button.getAttribute("data-filter");

        galleryItems.forEach(item => {
            if (filterValue === "all" || item.getAttribute("data-name") === filterValue) {
                item.classList.remove("hide");
                item.classList.add("show");
            } else {
                item.classList.remove("show");
                item.classList.add("hide");
            }
        });
    });
});

// 2. Lightbox Logic
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeIcon = document.querySelector(".close-icon");
const items = document.querySelectorAll(".item");

items.forEach(item => {
    item.addEventListener("click", () => {
        // Get the image source inside the clicked item
        const img = item.querySelector("img").src;
        // Set lightbox image source
        lightboxImg.src = img;
        // Show lightbox
        lightbox.classList.add("active");
    });
});

// Close Lightbox on Click of 'X'
closeIcon.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

// Close Lightbox on Click of background
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }
});