const menuDialog = document.querySelector("#site-menu");
const openMenuButton = document.querySelector("[data-menu-open]");
const closeMenuButton = document.querySelector("[data-menu-close]");

if (menuDialog && openMenuButton && closeMenuButton) {
  openMenuButton.addEventListener("click", () => menuDialog.showModal());
  closeMenuButton.addEventListener("click", () => menuDialog.close());

  menuDialog.addEventListener("click", (event) => {
    if (event.target === menuDialog) {
      menuDialog.close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuDialog.open) {
      menuDialog.close();
    }
  });

  menuDialog.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menuDialog.close());
  });
}
