// ==========================================================
// PROJECTS.JS: opens and closes the project detail pop-ups
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {

  // 1. OPEN: a card with data-dialog="project-1" opens the <dialog> whose id is "project-1"
  document.querySelectorAll("[data-dialog]").forEach((card) => {
    card.addEventListener("click", () => {
      document.getElementById(card.dataset.dialog).showModal();
    });
  });

  // 2. CLOSE with the X button
  document.querySelectorAll(".dialog__close").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  // 3. CLOSE by clicking the dark area outside the pop-up
  //    (pressing the Esc key also closes it automatically; the browser does that for free)
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;          // ignore clicks on the content inside
      const box = dialog.getBoundingClientRect();
      const clickedOutside =
        event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top  || event.clientY > box.bottom;
      if (clickedOutside) dialog.close();
    });
  });

});