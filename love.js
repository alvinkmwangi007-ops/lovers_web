function bloomRoses() {
    const emojis = ["🌹", "🌸", "💋", "✨"]; // roses, kisses, sparkles
    for (let i = 0; i < 10; i++) { // spawn multiple
        const item = document.createElement("div");
        item.classList.add("rose");

        // Random emoji from list
        item.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        // Random horizontal position
        item.style.left = Math.random() * window.innerWidth + "px";

        // Add to page
        document.body.appendChild(item);

        // Remove after animation
        setTimeout(() => item.remove(), 5000);
    }
}

// Attach to button
document.querySelector(".button").addEventListener("click", bloomRoses);
