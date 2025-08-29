document.getElementById("surprise-btn").addEventListener("click", () => {
  window.location.href = "https://anotepad.com/notes/68bh37jb";
});

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 3 + Math.random() * 2 + "s";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(createHeart, 600);
}
