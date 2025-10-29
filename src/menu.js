
const content = document.querySelector("#content");
const menu = document.createElement("div");

class Credit {
  constructor(user, name, image) {
    this.div = document.createElement("div");
    this.user = user;
    this.name = name;
    this.a1 = document.createElement("a");
    this.image = image;
    this.a2 = document.createElement("a");
  }

  get() {
    this.div.classList.add("credit");
    this.div.textContent = 'Photo by ';
    this.a1.classList.add("link");
    this.a1.href = `https://unsplash.com/@${this.user}?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash`;
    this.a1.target = '_blank';
    this.a1.textContent = this.name;
    this.div.appendChild(this.a1);
    this.div.append(' on ');
    this.a2.classList.add("link");
    this.a2.href = `https://unsplash.com/photos/${this.image}?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash`;
    this.a2.target = '_blank';
    this.a2.textContent = 'Unsplash';
    this.div.appendChild(this.a2);
    return this.div;
  }
}

class Dish {
  constructor(dish, price, credit) {
    this.dish = dish;
    this.dishdiv = document.createElement("div");
    this.price = price;
    this.pricediv = document.createElement("div");
    this.creditdiv = credit.get();
  }

  show() {
    this.dishdiv.classList.add("dish", this.dish);
    menu.appendChild(this.dishdiv);
    this.pricediv.classList.add("price");
    this.pricediv.textContent = this.price;
    this.dishdiv.appendChild(this.pricediv);
    this.dishdiv.appendChild(this.creditdiv);
  }

  remove() {
    this.dishdiv.removeChild(this.pricediv);
    this.dishdiv.removeChild(this.creditdiv);
    menu.removeChild(this.dishdiv);
  }
}

const wrcredit = new Credit('coco_bols', 'Cocobols', 'white-green-and-red-flower-bouquet-zW8wA4QwS2M')
const socredit = new Credit('ruthgeorgiev', 'Ruth Georgiev', 'white-ceramic-bowl-with-soup-Q4CLQ1BDybU');
const tacredit = new Credit('briewilly', 'Chad Montano', 'cooked-tacos-lP5MCM6nZ5A');
const sacredit = new Credit('ahungryblonde_', 'Sara Dubler', 'skewered-sandwich-on-green-plate-TM6QU10LUD0');

const wraps = new Dish('wraps', 'Mini Wraps . . . $15', wrcredit);
const soup = new Dish('soup', 'Squash Soup . . . $13', socredit);
const tacos = new Dish('tacos', 'Bean Tacos . . . $16', tacredit);
const sandwich = new Dish('sandwich', 'Veg Sandwich . . . $14', sacredit);

export const menushow = (() => {
  menu.classList.add("menu");
  content.appendChild(menu);
  wraps.show();
  soup.show();
  tacos.show();
  sandwich.show();
});

export const menuremove = (() => {
  if (content.children[1] != undefined) {
    wraps.remove();
    soup.remove();
    tacos.remove();
    sandwich.remove();
    content.removeChild(menu);
  }
});
