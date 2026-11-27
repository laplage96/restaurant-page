export default function loadHome() {
  const content = document.querySelector("#content");
  content.textContent = "";

  const heading = document.createElement("h1");
  heading.textContent = "La Table du Littoral";

  const heroImage = document.createElement("img");
  heroImage.src =
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80";
  heroImage.alt = "Warm dining room table set for guests";
  heroImage.width = 600;

  const description = document.createElement("p");
  description.textContent =
    "Welcome to La Table du Littoral, where bold coastal spices, fresh market ingredients, and warm hospitality come together every evening. From slow-simmered sauces to wood-fired plates, every dish is crafted to turn a simple meal into a memorable gathering.";

  content.append(heading, heroImage, description);
}
