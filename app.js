const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.querySelector(".sr-only").textContent = isOpen ? "Open navigation" : "Close navigation";
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.querySelector(".sr-only").textContent = "Open navigation";
      navigation.classList.remove("is-open");
      const servicesMenu = navigation.querySelector(".nav-dropdown");
      if (servicesMenu) servicesMenu.open = false;
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
