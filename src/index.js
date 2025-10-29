import "./style.css";
import { titleshow } from "./title.js";
import { homeshow, homeremove } from "./home.js";
import { menushow, menuremove } from "./menu.js";
import { aboutshow, aboutremove } from "./about.js";

titleshow();

homeshow();
let page = 'home';

const homeButton = document.querySelector(".homebtn");

homeButton.addEventListener("click", () => {
  if (page == 'menu') {
    menuremove();
  } else if (page == 'about') {
    aboutremove();
  }
  homeshow();
  page = 'home';
});

const menuButton = document.querySelector(".menubtn");

menuButton.addEventListener("click", () => {
  if (page == 'home') {
    homeremove();
  } else if (page == 'about') {
    aboutremove();
  }
  menushow();
  page = 'menu';
});

const aboutButton = document.querySelector(".aboutbtn");

aboutButton.addEventListener("click", () => {
  if (page == 'home') {
    homeremove();
  } else if (page == 'menu') {
    menuremove();
  }
  aboutshow();
  page = 'about';
});
