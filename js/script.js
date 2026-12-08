const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".pub-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".pub-tab").forEach((button) => {
      button.classList.remove("active");
      button.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const selectedStatus = tab.dataset.filter;
    document.querySelectorAll(".publication").forEach((item) => {
      item.hidden = item.dataset.status !== selectedStatus;
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
