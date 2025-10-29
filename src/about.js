
const content = document.querySelector("#content");
const about = document.createElement("div");
const p1 = document.createElement("p");
const p2 = document.createElement("p");

export const aboutshow = (() => {
  about.classList.add("about");
  content.appendChild(about);
  p1.textContent = 'Ever since he was young, Shiva has been inspired and intrigued by food. Learning the industry in many different ways, he worked and traveled around the world in many highly regarded restaurants. Eventually, his travels brought him to the Kootenay Lake region where he met Parvati at the Yasodhara Ashram. She introduced him to more spiritually oriented organic and vegan food that was grown and sold in the region. He had never tasted anything so delicious.';
  about.appendChild(p1);
  p2.textContent = 'Soon they fell in love and bought some land near the ashram, built a house and settled down. After a few years of living, loving and working together to hone their recipes, they decided they wanted to open a restaurant. As the back of their land ended at the top of a hill overlooking Kootenay Lake. It seemed like the perfect place. Kootenay Kitchen was born in the summer of 2022.';
  about.appendChild(p2);
});

export const aboutremove = (() => {
  if (content.children[1] != undefined) {
    about.removeChild(p1);
    about.removeChild(p2);
    content.removeChild(about);
  }
});
