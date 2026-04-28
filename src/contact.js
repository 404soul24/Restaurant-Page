const createContactPage = () => {
  const div = document.createElement("div");

  const h1 = document.createElement("h1");
  h1.textContent = "Contact Us";

  const address = document.createElement("p");
  address.textContent = "123 Olive Street, Rome, Italy";

  const phone = document.createElement("p");
  phone.textContent = "Phone: +39 06 1234 5678";

  const email = document.createElement("p");
  email.textContent = "Email: hello@labellacucina.com";

  div.appendChild(h1);
  div.appendChild(address);
  div.appendChild(phone);
  div.appendChild(email);

  h1.style.fontSize = "2rem";
  h1.style.fontWeight = "500";
  h1.style.marginBottom = "0.5rem";

  document.getElementById("content").appendChild(div);
};

export default createContactPage;
