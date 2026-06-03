# 📚 Online Library — React App

<div align="center">

![Online Library Banner](https://img.shields.io/badge/Online%20Library-React%20App-e94560?style=for-the-badge&logo=react&logoColor=white)

[![Live Demo](https://img.shields.io/badge/🌐%20Live%20Demo-react--online--library--app.vercel.app-e94560?style=for-the-badge)](https://react-online-library-app.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646cff?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Redux](https://img.shields.io/badge/Redux%20Toolkit-2.0-764abc?style=for-the-badge&logo=redux)](https://redux-toolkit.js.org/)
[![GitHub](https://img.shields.io/badge/GitHub-Avisek14-a855f7?style=for-the-badge&logo=github)](https://github.com/Avisek14)
[![Portfolio](https://img.shields.io/badge/Portfolio-Avisek%20Sahoo-3b82f6?style=for-the-badge)](https://avisek14.github.io/Avisek-portfolio/)

**A fully responsive Online Library System built with React + Vite, React Router v6, and Redux Toolkit — featuring book browsing, category filtering, search, and the ability to add new books.**

</div>

---

## 🌐 Live Demo

👉 **[react-online-library-app.vercel.app](https://react-online-library-app.vercel.app/)**

---

## 🎯 What is Online Library?

Online Library is a React-based web application that lets users explore books across multiple categories, search by title or author, view detailed book information, and add new books to the library. State is managed globally using Redux Toolkit, and navigation is handled via React Router v6 with dynamic routing.

---

## ✨ Features

- 🏠 **Home Page** — Welcome hero, book categories, and popular book cards
- 🔍 **Browse Books** — Filter books by category with dynamic routing (`/books/:category`)
- 🔎 **Search** — Filter books by title or author in real time
- 📖 **Book Details** — Dynamic route showing full book info (title, author, description, rating)
- ➕ **Add Book** — Form with full validation; new book added to Redux store and shown first in Browse
- 🗂️ **Redux State** — Global books list managed with Redux Toolkit
- 🚫 **404 Page** — Displays the invalid URL and a link back to Home (no Navbar)
- 📱 **Fully Responsive** — Works on mobile and desktop
- 🎨 **Custom Styling** — Clean UI with navy + red accent color theme
- 🔖 **Custom Favicon** — SVG favicon matching the app's color theme

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React 19 + Vite | UI Framework & Build Tool |
| React Router v6 | Client-side Routing & Dynamic Routes |
| Redux Toolkit | Global State Management |
| React Redux | Connecting Redux to React |
| CSS (Custom) | Styling & Responsive Layout |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- Git

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/Avisek14/React_Online_Library_APP.git
cd React_Online_Library_APP
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the development server**
```bash
npm run dev
```

**4. Open in browser**
```
http://localhost:5173
```

### Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
React_Online_Library_APP/
├── public/
│   └── favicon.svg               # Custom SVG favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Navigation bar with active links
│   │   └── Navbar.css            # Navbar styles
│   ├── data/
│   │   └── books.js              # Dummy book data (10 books, 5 categories)
│   ├── pages/
│   │   ├── Home.jsx              # Landing page with categories & popular books
│   │   ├── Home.css
│   │   ├── BrowseBooks.jsx       # Books list with category filter & search
│   │   ├── BrowseBooks.css
│   │   ├── BookDetails.jsx       # Dynamic book detail page
│   │   ├── BookDetails.css
│   │   ├── AddBook.jsx           # Add book form with validation
│   │   ├── AddBook.css
│   │   ├── NotFound.jsx          # 404 page with invalid URL display
│   │   └── NotFound.css
│   ├── redux/
│   │   ├── store.js              # Redux store configuration
│   │   └── booksSlice.js         # Books slice with addBook action
│   ├── App.jsx                   # Route definitions
│   ├── main.jsx                  # Entry point with Provider & BrowserRouter
│   └── index.css                 # Global styles
├── index.html
├── vite.config.js
└── package.json
```

---

## 📄 Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Welcome message, categories, popular books |
| `/books` | Browse Books | All books with search bar |
| `/books/:category` | Browse Books | Books filtered by category |
| `/book/:id` | Book Details | Full details of a selected book |
| `/add-book` | Add Book | Form to add a new book |
| `*` | 404 Not Found | Invalid route with URL display |

---

## 🗂️ Redux State Management

The books list is managed globally using **Redux Toolkit**.

- **Initial State** — Loaded from `src/data/books.js` (10 dummy books)
- **`addBook` action** — Adds a new book to the **beginning** of the list using `unshift`
- **All pages** read from the Redux store using `useSelector`
- **Add Book page** dispatches the `addBook` action using `useDispatch`

---

## 🎯 How to Use

1. **Browse** — Click "Browse Books" in the navbar to see all books
2. **Filter** — Click any category (Fiction, Sci-Fi, etc.) to filter books
3. **Search** — Type in the search bar to filter by title or author
4. **View Details** — Click "View Details" on any book card
5. **Add a Book** — Click "Add Book" in the navbar, fill the form, and submit
6. **New book** appears at the top of the Browse Books page after submission

---

## ✅ Assignment Requirements Checklist

| Requirement | Status |
|---|---|
| Created using Vite | ✅ |
| Home page with welcome message & categories | ✅ |
| Popular books displayed as cards | ✅ |
| Navbar with Home, Browse Books, Add Book | ✅ |
| Browse Books with category filter | ✅ |
| Dynamic routing `/books/:category` | ✅ |
| View Details link on each book | ✅ |
| Search by title or author | ✅ |
| Book Details dynamic route | ✅ |
| Show title, author, description, rating | ✅ |
| Back to Browse button | ✅ |
| Add Book form | ✅ |
| Redux state management | ✅ |
| New book appears at beginning after submit | ✅ |
| Form validation | ✅ |
| 404 page with invalid URL displayed | ✅ |
| 404 page has no Navbar | ✅ |
| 404 page has link back to Home | ✅ |
| Styled with CSS | ✅ |
| 10+ GitHub commits | ✅ |
| README with run instructions | ✅ |
| Comments throughout codebase | ✅ |

---


## 🌐 Deployment

| Service | URL |
|---|---|
| 🌐 Frontend | [react-online-library-app.vercel.app](https://react-online-library-app.vercel.app/) |
| 💻 GitHub Repo | [Avisek14/React_Online_Library_App](https://github.com/Avisek14/React_Online_Library_App/tree/main) |
| 🚀 Platform | Vercel |

---

## 👨‍💻 Developer

<div align="center">

**Avisek Sahoo**
Full Stack Developer

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-06b6d4?style=flat-square)](https://avisek14.github.io/Avisek-portfolio/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-3b82f6?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/avisek-sahoo-907186341/)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-a855f7?style=flat-square&logo=github)](https://github.com/Avisek14)
[![Email](https://img.shields.io/badge/Email-Contact-22c55e?style=flat-square&logo=gmail)](mailto:sahoo143avisek@gmail.com)

</div>

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

Made with ❤️ by **Avisek Sahoo** © 2026

⭐ **Star this repo if you liked it!** ⭐

</div>