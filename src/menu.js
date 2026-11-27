export default function loadMenu() {
  const content = document.querySelector("#content");

  const tabContainer = document.createElement("div");
  tabContainer.classList.add("tab-panel", "menu-panel");

  const heading = document.createElement("h1");
  heading.textContent = "Menu";

  const itemList = document.createElement("ul");
  itemList.style.listStyle = "none";
  itemList.style.padding = "0";

  const dishes = [
    {
      name: "Grilled Atlantic Red Snapper",
      price: "8,500 XAF",
      details:
        "Charcoal-grilled whole snapper with herb oil, plantains, and citrus.",
    },
    {
      name: "Smoked Pepper & Ginger Chicken",
      price: "6,200 XAF",
      details:
        "Slow-roasted chicken glazed with aromatic spice reduction and steamed rice.",
    },
    {
      name: "Spiced Hibiscus & Ginger Cooler",
      price: "2,000 XAF",
      details: "Chilled house infusion served over ice with fresh mint.",
    },
  ];

  dishes.forEach((dish) => {
    const item = document.createElement("li");
    item.style.marginBottom = "1rem";

    const title = document.createElement("h2");
    title.textContent = `${dish.name} — ${dish.price}`;

    const desc = document.createElement("p");
    desc.textContent = dish.details;

    item.append(title, desc);
    itemList.appendChild(item);
  });

  tabContainer.append(heading, itemList);
  content.appendChild(tabContainer);
}
