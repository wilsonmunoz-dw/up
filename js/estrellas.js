const tabButtons = document.querySelectorAll(".capitulos-nav__btn");
const seasonPanels = document.querySelectorAll(".season-panel");

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        const season = button.dataset.season;

        tabButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        seasonPanels.forEach(panel => {
            panel.classList.remove("active");

            if(panel.dataset.season === season){
                panel.classList.add("active");
            }
        });
    });
});