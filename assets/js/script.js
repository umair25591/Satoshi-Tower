const modal = document.getElementById("rulesModal");
const openBtn = document.querySelector(".rules-modal-link");
const closeBtn = document.querySelector("#modal-close-btn");

openBtn.addEventListener("click", function(e) {
    e.preventDefault(); 
    modal.style.display = "flex";
});

closeBtn.addEventListener("click", function() {
    modal.style.display = "none";
});

window.addEventListener("click", function(e) {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});