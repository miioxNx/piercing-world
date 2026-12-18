let previousButton = null;

// Відкриття інформаційного віконця
function openModal(id) {
    const modal = document.getElementById(id);

    if (modal) {
        previousButton = document.activeElement;

        modal.style.display = "flex";
        document.body.style.overflow = "hidden";

        modal.querySelector(".close").focus();
    }
}

// Закриття віконця
function closeModal(id) {
    const modal = document.getElementById(id);

    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "";

        if (previousButton) {
            previousButton.focus();
        }
    }
}

// Закриття при натисканні поза віконцем
window.addEventListener("click", function(event) {
    if (event.target.classList.contains("modal")) {
        closeModal(event.target.id);
    }
});

// Закриття клавішею Escape
window.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal").forEach(function(modal) {
            if (modal.style.display === "flex") {
                closeModal(modal.id);
            }
        });
    }
});
