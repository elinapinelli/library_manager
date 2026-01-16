import { useState } from "react";
import BookItem from "../components/BookItem";
import BookForm from "../components/BookForm";

function BooksPage({ books, setBooks, theme }) {
  const [search, setSearch] = useState("");
  const [filterGenre, setFilterGenre] = useState("");
  const [showPrestiti, setShowPrestiti] = useState(false);

  const deleteBook = (id) => setBooks(books.filter((b) => b.id !== id));
  const toggleDisponibile = (id) => {
    setBooks(
      books.map((b) => (b.id === id ? { ...b, disponibile: !b.disponibile } : b))
    );
  };
  const loanBook = (id) => {
    setBooks(
      books.map((b) => {
        if (b.id === id) {
          if (b.inPrestito) return { ...b, inPrestito: false, dataRestituzione: null };
          const data = prompt("Inserisci la data di restituzione (YYYY-MM-DD):");
          if (!data) return b;
          return { ...b, inPrestito: true, dataRestituzione: data };
        }
        return b;
      })
    );
  };

  let filteredBooks = books
    .filter(
      (b) =>
        b.titolo.toLowerCase().includes(search.toLowerCase()) ||
        b.autore.toLowerCase().includes(search.toLowerCase())
    )
    .filter((b) =>
      filterGenre === "" ? true : b.genere.toLowerCase().includes(filterGenre.toLowerCase())
    );

  if (showPrestiti) filteredBooks = filteredBooks.filter((b) => b.inPrestito);

  const inputStyle = {
    padding: "6px 8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    backgroundColor: theme === "light" ? "#fff" : "#000",
    color: theme === "light" ? "#000" : "#fff",
    marginRight: "10px",
  };

  return (
    <div>
      <h2>Lista Libri</h2>
      <BookForm onAddBook={(newBook) => setBooks([...books, newBook])} theme={theme} />

      <div style={{ marginBottom: "15px" }}>
        <input
          placeholder="Cerca per titolo o autore"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="Filtra per genere"
          value={filterGenre}
          onChange={(e) => setFilterGenre(e.target.value)}
          style={{ ...inputStyle, marginRight: 0 }}
        />
        <button
          onClick={() => setShowPrestiti(!showPrestiti)}
          style={{
            marginLeft: "10px",
            padding: "5px 10px",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "#8e1f2c",
            color: "white",
            cursor: "pointer",
          }}
        >
          {showPrestiti ? "Mostra tutti" : "Solo prestiti"}
        </button>
      </div>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)", // σταθερά 3 βιβλία ανά σειρά
          gap: "15px",
        }}
      >
        {filteredBooks.map((book) => (
          <BookItem
            key={book.id}
            book={book}
            onDelete={deleteBook}
            onToggle={toggleDisponibile}
            onLoan={loanBook}
            theme={theme}
          />
        ))}
      </ul>
    </div>
  );
}

export default BooksPage;
