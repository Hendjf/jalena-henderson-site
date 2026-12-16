document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".impact-toggle");

  toggles.forEach((btn) => {
    const impactList = btn.nextElementSibling;
    if (!impactList) return;

    btn.addEventListener("click", () => {
      const isHidden = impactList.hasAttribute("hidden");
      if (isHidden) {
        impactList.removeAttribute("hidden");
      } else {
        impactList.setAttribute("hidden", "");
      }

      btn.setAttribute("aria-expanded", String(isHidden));
      btn.textContent = isHidden ? "Hide impact" : "Impact notes";
    });
  });

  const yearEl = document.querySelector("#year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
