
const content = document.querySelector("#content");
const home = document.createElement("div");
const text = document.createElement("div");
const loc = document.createElement("div");

export const homeshow = (() => {
  home.classList.add("home");
  content.appendChild(home);
  text.classList.add("text");
  text.textContent = 'Enjoy a spectacular view of Kootenay Lake while you dine.';
  home.appendChild(text);
  loc.classList.add("loc");
  loc.textContent = 'British Columbia, Canada';
  home.appendChild(loc);
});

export const homeremove = (() => {
  if (content.children[1] != undefined) {
    home.removeChild(loc);
    home.removeChild(text);
    content.removeChild(home);
  }
});
