export default function loadContact() {
  const content = document.querySelector("#content");

  const tabContainer = document.createElement("div");
  tabContainer.classList.add("tab-panel", "contact-panel");

  const heading = document.createElement("h1");
  heading.textContent = "Contact Us";

  const hours = document.createElement("p");
  hours.textContent = "Hours: Tue–Sun, 12:00 PM – 10:30 PM";

  const address = document.createElement("p");
  address.textContent = "Location: Bonabéri, Douala, Littoral Region";

  const phone = document.createElement("p");
  phone.textContent = "Phone / Reservations: +237 6 00 00 00 00";

  tabContainer.append(heading, hours, address, phone);
  content.appendChild(tabContainer);
}
