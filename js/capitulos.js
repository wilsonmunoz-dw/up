const buttons = document.querySelectorAll(".capitulos-nav__btn");
const panels = document.querySelectorAll(".season-panel");

buttons.forEach(button=>{
    button.addEventListener("click",()=>{

        const season = button.dataset.season;

        buttons.forEach(btn=>btn.classList.remove("active"));
        panels.forEach(panel=>panel.classList.remove("active"));

        button.classList.add("active");
        document
            .querySelector(`.season-panel[data-season="${season}"]`)
            .classList.add("active");
    });
});


document.querySelectorAll(".momento-card").forEach(card=>{
    card.addEventListener("click",()=>{
        card.classList.toggle("active");
    });
});