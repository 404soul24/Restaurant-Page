const createMenuPage = () => {
  const div = document.createElement("div");

  const h1 = document.createElement("h1");
  h1.textContent = "Our Menu";

  const items = [
    { name: "Spaghetti Carbonara", price: "$14" },
    { name: "Margherita Pizza", price: "$12" },
    { name: "Tiramisu", price: "$7" },
    { name: "Bruschetta", price: "$6" },
  ];

  items.forEach(({ name, price }) => {
    const item = document.createElement("p");
    item.textContent = `${name} — ${price}`;
    div.appendChild(item);
  });

  div.appendChild(h1);

  h1.style.fontSize = "2rem";
  h1.style.fontWeight = "500";
  h1.style.marginBottom = "0.5rem";

  document.getElementById("content").appendChild(div);
};

export default createMenuPage;
