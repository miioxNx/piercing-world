
const form = document.getElementById("feedbackForm");
const messages = document.getElementById("messages");
const status = document.getElementById("status");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const type = document.getElementById("type").value;
    const message = document.getElementById("message").value;

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            const card = document.createElement("div");
            card.className = "message-card";

            const title = document.createElement("h3");
            title.textContent = name;

            const category = document.createElement("p");
            category.textContent = "Тип: " + type;

            const text = document.createElement("p");
            text.textContent = message;

            card.append(title, category, text);
            messages.appendChild(card);

            status.textContent = "Повідомлення успішно надіслано!";
            form.reset();
        } else {
            status.textContent = "Помилка надсилання. Спробуй ще раз.";
        }
    } catch (error) {
        status.textContent = "Не вдалося надіслати повідомлення.";
    }
});
