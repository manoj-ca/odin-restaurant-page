const content = document.querySelector("#content");
const title = document.createElement("div");
const name = document.createElement("div");

export const titleshow = (() => {
  content.appendChild(title);
  name.classList.add("name");
  name.textContent = 'Kootenay Kitchen';
  title.appendChild(name);
  const desc = document.createElement("div");
  desc.classList.add("desc");
  desc.textContent = 'Organic Vegan Cuisine';
  title.appendChild(desc);
});
