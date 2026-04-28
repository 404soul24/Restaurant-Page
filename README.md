# 🍝 La Bella Cucina — Restaurant Page

A clean, minimalist single-page restaurant website built with **vanilla JavaScript** and **Webpack**. The site dynamically renders content through tab-based navigation — no page reloads required.

## 🌐 Live Preview

👉 **[restaurant-page-lilac.vercel.app](https://restaurant-page-lilac.vercel.app)**

## ✨ Features

- **Tab-based SPA navigation** — seamlessly switch between Home, Menu, and Contact pages without reloading
- **DOM manipulation** — all content is generated dynamically via JavaScript modules
- **Responsive dark header** with hover/active button states
- **Webpack bundling** with hot-reload dev server
- **Deployed on Vercel** for instant live preview

## 📸 Pages

| Page        | Description                                                                 |
|-------------|-----------------------------------------------------------------------------|
| **Home**    | Welcome section with the restaurant name, tagline, and a brief description  |
| **Menu**    | List of classic Italian dishes with prices (Carbonara, Pizza, Tiramisu, etc.) |
| **Contact** | Address, phone number, and email for the restaurant                         |

## 🛠️ Tech Stack

- **HTML5** — semantic markup via `template.html`
- **CSS3** — custom styles with dark-themed navigation
- **JavaScript (ES Modules)** — modular page rendering
- **Webpack 5** — bundling, dev server, and asset management
- **Vercel** — deployment & hosting

## 📁 Project Structure

```
Restaurant Page/
├── src/
│   ├── index.js          # Entry point — sets up navigation & event listeners
│   ├── home.js           # Home page content generator
│   ├── menu.js           # Menu page content generator
│   ├── contact.js        # Contact page content generator
│   ├── style.css         # Global styles
│   └── template.html     # HTML template with nav & content container
├── webpack.config.cjs    # Webpack configuration
├── vercel.json           # Vercel deployment config
├── package.json          # Dependencies & scripts
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/404soul24/Restaurant-Page.git
cd Restaurant-Page

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server with hot reload
npm run dev
```

The app will open automatically at `http://localhost:8080`.

### Production Build

```bash
# Build for production
npm run build
```

Output will be generated in the `dist/` directory.

## 📄 License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).
