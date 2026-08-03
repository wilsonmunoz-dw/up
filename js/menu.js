const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const items = document.querySelectorAll(".nav li");

toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    nav.classList.toggle("active");
});

items.forEach((item,i)=>{
    item.style.opacity="0";
    item.style.transform="translateY(20px)";

    setTimeout(()=>{
        item.style.transition=".6s";
        item.style.opacity="1";
        item.style.transform="translateY(0)";
    },150 * i);
});