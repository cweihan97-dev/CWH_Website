{
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.querySelector("#year").textContent = new Date().getFullYear();
}
