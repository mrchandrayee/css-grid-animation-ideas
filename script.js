// The animation effects are CSS-driven. This script adds keyboard and touch-friendly replay.
document.querySelectorAll(".demo-card").forEach(card => {
  const grid = card.querySelector(".grid");
  if (!grid) return;
  card.addEventListener("click", () => {
    grid.classList.remove("replay");
    void grid.offsetWidth;
    grid.classList.add("replay");
    window.setTimeout(() => grid.classList.remove("replay"), 900);
  });
});
