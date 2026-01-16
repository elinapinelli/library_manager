import { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import BooksPage from "./pages/BooksPage"
import BookDetailPage from "./pages/BookDetailPage"
import { booksData } from "./data/books"

function App() {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("books")
    return saved
      ? JSON.parse(saved)
      : booksData.map(b => ({ ...b, inPrestito: false, dataRestituzione: null }))
  })

  const [theme, setTheme] = useState("light")

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books))
  }, [books])

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light")

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: theme === "light" ? "#fce6cf" : "#2f1e0c",
      color: theme === "light" ? "#000" : "#fff",
      padding: "20px"
    }}>
      <Router>
        <header style={{ marginBottom: "20px" }}>
          <button
            onClick={toggleTheme}
            style={{
              padding: "6px 12px",
              backgroundColor: "#8e1f2c",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Cambia tema
          </button>
        </header>

        <Routes>
          <Route path="/" element={<BooksPage books={books} setBooks={setBooks} theme={theme} />} />
          <Route path="/books/:id" element={<BookDetailPage books={books} setBooks={setBooks} theme={theme} />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
