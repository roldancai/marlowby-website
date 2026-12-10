/* ============================================================
   Marlowby shared script (used on every page)
   1. Star rating (FAQ & Reviews page)
   2. Form "Submit" buttons: clear every field (and the stars)
   ============================================================ */

/* ---------- 1. Star rating ---------- */
document.querySelectorAll(".stars").forEach((group) => {
  const stars = Array.from(group.querySelectorAll(".star"));
  let rating = 0;

  // Fill the first n stars
  function paint(n) {
    stars.forEach((star, i) => star.classList.toggle("is-filled", i < n));
  }

  // Save the rating and update accessibility state
  function setRating(n) {
    rating = n;
    stars.forEach((star, i) => {
      star.setAttribute("aria-checked", String(i + 1 === n));
      // Only one star is in the tab order at a time
      star.tabIndex = n === 0 ? (i === 0 ? 0 : -1) : i + 1 === n ? 0 : -1;
    });
    paint(n);
  }

  stars.forEach((star, i) => {
    star.addEventListener("click", () => setRating(i + 1));

    // Hover preview
    star.addEventListener("mouseenter", () => paint(i + 1));

    // Arrow keys move between stars
    star.addEventListener("keydown", (event) => {
      let next = null;
      if (event.key === "ArrowRight" || event.key === "ArrowUp") next = Math.min(i + 2, stars.length);
      if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = Math.max(i, 1);
      if (next !== null) {
        event.preventDefault();
        setRating(next);
        stars[next - 1].focus();
      }
    });
  });

  // Stop the preview when the mouse leaves; show the saved rating again
  group.addEventListener("mouseleave", () => paint(rating));

  // The form tells the stars to reset after Submit
  group.addEventListener("stars:reset", () => setRating(0));

  setRating(0);
});

/* ---------- 2. Forms: Submit clears everything ---------- */
document.querySelectorAll("form[data-clear-form]").forEach((form) => {
  const status = form.querySelector(".form-status");
  let timer;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Empty every text box
    form.reset();

    // Un-color the stars, if this form has them
    form.querySelectorAll(".stars").forEach((group) => {
      group.dispatchEvent(new Event("stars:reset"));
    });

    // Short confirmation that fades away
    if (status) {
      status.textContent = form.dataset.success || "Thanks!";
      clearTimeout(timer);
      timer = setTimeout(() => (status.textContent = ""), 4000);
    }
  });
});
