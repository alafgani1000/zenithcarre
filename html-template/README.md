# ZenithCare Prime - HTML Template

A premium, modern medical clinic website template built with standard HTML5, Vite, and Tailwind CSS v4. Designed with a "Warm Clinical Luxury" aesthetic that balances clinical professionalism with approachable warmth.

This is the HTML template version of the **ZenithCare Prime** theme, offering 100% parity in design and features with the React JS version.

---

## 🚀 Quick Start (No Node.js Required)

If you are not a developer and just want to edit the HTML files directly, please open the `dist` folder. The `dist` folder contains the fully compiled, ready-to-use HTML, CSS, and JS files. You can just double click `index.html` to open it in your browser!

**Support:**
For questions or help, contact: **alafganigani@gmail.com**

---

## Developer Guide (With Vite & Node.js)

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your computer.

### Installation

1. Navigate to the `html-template` directory:
   ```bash
   cd html-template
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Development Server

Start the local development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` (or the URL shown in your terminal).

### Building for Production

Compile and bundle the project for production:
```bash
npm run build
```
This will generate optimized, minified HTML, CSS, and JS assets in the `dist` directory at the root of the project workspace (`../dist`).

---

## Directory Structure

```
├── src/
│   ├── css/
│   │   └── style.css         # Global Tailwind styles & CSS variables
│   ├── partials/             # Handlebars reusable template partials
│   │   ├── head.html         # Meta tags, favicon, and scripts import
│   │   ├── navbar.html       # Responsive sticky navigation with dark mode toggle & login modal
│   │   └── footer.html       # Footer content with floating WhatsApp button
│   ├── index.html            # Homepage (featured doctors, services, testimonials)
│   ├── services.html          # Filterable Services listing
│   ├── services-detail.html   # Dynamic Service detail profile
│   ├── doctors.html           # Searchable Doctors directory
│   ├── doctors-detail.html    # Dynamic Doctor detail profile
│   ├── booking.html           # 5-step interactive appointment booking wizard
│   ├── blog.html              # Health blog listing with category and search
│   ├── blog-detail.html       # Dynamic blog article page with custom markdown parser
│   └── contact.html           # Contact form, directions, FAQ accordion
├── vite.config.js             # Vite configuration with Handlebars template support
├── package.json               # Node packages and scripts
└── package-lock.json
```

---

## Parity Features Included

1. **Global Dark Mode**: Responsive light/dark mode toggles seamlessly in the navbar across all pages.
2. **Interactive Booking Wizard**: 5-step wizard with dynamic filtering, auto-selecting available doctors, and query parameter pre-selection (`booking.html?doctor=amelia-hartono` or `booking.html?service=cardiology`).
3. **Dynamic Page Loading**: `services-detail.html`, `doctors-detail.html`, and `blog-detail.html` load data dynamically based on URL query parameters (`?id=` or `?slug=`).
4. **Floating WhatsApp Chat Button**: Floating customer service WhatsApp button global widget with status ping animation.
5. **Patient Login Modal**: Dynamic portal login popup with password view toggle and toast notifications.
