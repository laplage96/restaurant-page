import "./styles.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

const content = document.querySelector("#content");
const navButtons = document.querySelectorAll("header nav button");

const tabs = {
  home: loadHome,
  menu: loadMenu,
  contact: loadContact,
};

function setActiveButton(tabName) {
  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabName);
  });
}

function switchTab(tabName) {
  const renderTab = tabs[tabName];
  if (!renderTab) return;

  content.replaceChildren();
  setActiveButton(tabName);
  renderTab();
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    switchTab(button.dataset.tab);
  });
});

switchTab("home");
