# BookNest

BookNest is a mobile-responsive frontend bookstore web application designed with a clean white and baby pink editorial aesthetic, paired **Outfit** and **Plus Jakarta Sans** typography, and `LocalStorage` state persistence.

## Features

* **Browse, Search & Filter:** Search books by title or author, filter by category, maximum price, and star rating, and sort results by popularity, price, release year, or title.
* **Side-by-Side Book Comparison:** Select up to 3 books to compare pricing, ratings, publication year, page count, estimated reading time, and summaries.
* **Quick Peek Modal:** Open a fast preview modal from any book card to inspect details, read a sample, add to cart, or save to wishlist.
* **Sample Chapter Reader:** Read opening chapter excerpts with live font size controls (`A-` / `A+`), paper themes (`White`, `Baby Pink`, `Sepia`), estimated reading time, a focus session timer, and persistent per-book reader notes.
* **Cart, Promo Codes & Demo Checkout:** Adjust item quantities, apply promo codes (`PINK15`, `BOOKNEST10`, `READ25`), and test a simulated checkout flow.
* **Wishlist, 2026 Reading Goal & Reviews:** Save books to a wishlist, track completed reads toward a customizable 2026 target, and post user reviews saved locally in the browser.

## Tech Stack

* **Markup & Styling:** HTML5, CSS3 (responsive layouts, modals, and reading mode)
* **Scripting:** Vanilla JavaScript (`ES6+`)
* **Typography:** Google Fonts (`Outfit` and `Plus Jakarta Sans`)
* **Client Storage:** Browser `LocalStorage` (cart, wishlist, promo codes, reading goal, read books, user reviews, and reader notes)

## Project Structure

```text
BookNest/
├── index.html
├── books.html
├── book.html
├── cart.html
├── wishlist.html
├── checkout.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
