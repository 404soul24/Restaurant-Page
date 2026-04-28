import './style.css';
import createHomePage from './home.js';
import createMenuPage from './menu.js';
import createContactPage from './contact.js';

const clearContent = () => {
  const content = document.getElementById('content');
  content.innerHTML = '';
};

const homeBtn = document.querySelector('nav button:nth-child(1)');
const menuBtn = document.querySelector('nav button:nth-child(2)');
const contactBtn = document.querySelector('nav button:nth-child(3)');

homeBtn.addEventListener('click', () => {
  clearContent();
  createHomePage();
});

menuBtn.addEventListener('click', () => {
  clearContent();
  createMenuPage();
});

contactBtn.addEventListener('click', () => {
  clearContent();
  createContactPage();
});

createHomePage();