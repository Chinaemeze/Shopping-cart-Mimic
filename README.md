# Shopping Cart Mimic

A dynamic, fully responsive vanilla JavaScript shopping cart application built using modern DOM manipulation techniques and event delegation patterns. This project features a centralized global state and a data-action driven UI flow.

## 🚀 Live Demo
[View the Live Application Here]([https://your-username.github.io/shopping-cart-mimic/](https://chinaemeze.github.io/Shopping-cart-Mimic/)) *(Replace with your actual GitHub Pages link)*

---

## ✨ Features

- **Dynamic Inventory Management:** Easily add custom items to your shopping dashboard via the input form with auto-generated unique tracking IDs.
- **State-Driven UI:** The UI dynamically adapts based on application data—hiding/showing placeholder text or elements (like the cart counter badge) contextually.
- **Interactive Frosted Glass Overlay:** A sleek, modern backdrop-filter shopping cart sliding drawer containing your selected items.
- **Real-Time Synchronized Deletion:** Remove items instantly either from the product card or straight from the checkout list.

---

## 🛠️ Architecture & Concepts Used

Rather than attaching individual event listeners to every single button—which harms browser performance—this project is engineered with an **advanced Vanilla JS design pattern**:

* **Centralized Global State:** All inventory data, tracking flags, and cart counts are handled via a single source of truth (`state` object).
* **The "Dispatcher" Pattern:** Utilizes **Event Delegation** by attaching a single click listener to the `#app` root container, intercepting `data-action` attributes from target elements dynamically.
* **Declarative Action Mapping:** Employs an `actionsMap` object config lookup to cleanly fire corresponding UI operations based on user clicks, heavily eliminating `if/else` spaghetti code.
* **HTML Templates:** Uses native `<template>` HTML tags to safely clone and paint structures into the DOM layout dynamically.

---

## 🎨 Technologies Used

- **HTML5:** Semantic architecture including native fragments via the `<template>` API.
- **CSS3:** Custom flexbox/grid layout and high-performance modern styles (`backdrop-filter` for the frosted glass UI).
- **JavaScript (ES6+):** Advanced DOM manipulation, custom object array methods (`.find()`, `.findIndex()`, `.splice()`), and structured event dispatching.
- **IonIcons:** Scalable SVG icon pack integration.

---

## 📦 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/shopping-cart-mimic.git](https://github.com/your-username/shopping-cart-mimic.git)
