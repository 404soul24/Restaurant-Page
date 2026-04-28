const createHomePage = () => {
  const div = document.createElement("div");

  const h1 = document.createElement("h1");
  h1.textContent = "La Bella Cucina";

  const tagline = document.createElement("p");
  tagline.textContent = "Authentic Italian flavors in the heart of the city.";

  const description = document.createElement("p");
  description.textContent =
    "Every dish is crafted with fresh, locally sourced ingredients " +
    "and recipes passed down through generations.";

  div.appendChild(h1);
  div.appendChild(tagline);
  div.appendChild(description);

  h1.style.fontSize = "2rem";
  h1.style.fontWeight = "500";
  h1.style.marginBottom = "0.5rem";

  document.getElementById("content").appendChild(div);
};

export default createHomePage;
