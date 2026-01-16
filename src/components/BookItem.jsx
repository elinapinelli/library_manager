import { Link } from "react-router-dom";

function BookItem({ book, onDelete, onToggle, onLoan, theme }) {
  const isOverdue =
    book.inPrestito && new Date(book.dataRestituzione) < new Date();

  const liBackground =
    theme === "light"
      ? isOverdue
        ? "#f8d7da"
        : "#fff"
      : isOverdue
      ? "#8b0000"
      : "#000";

  const textColor = theme === "light" ? "#000" : "#fff";

  const prestitoBackground = book.inPrestito
    ? theme === "light"
      ? "#6c757d"
      : "#444"
    : theme === "light"
    ? "#ffa500"
    : "#008000";

  const prestitoStyle = {
    padding: "4px 10px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: prestitoBackground,
    color: "#fff",
    cursor: "pointer",
    minWidth: "70px",
    height: "32px",
    fontSize: "0.9rem"
  };

  return (
    <li
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "12px",
        borderRadius: "8px",
        backgroundColor: liBackground,
        color: textColor,
        boxShadow:
          theme === "light"
            ? "0 2px 5px rgba(0,0,0,0.1)"
            : "0 2px 5px rgba(255,255,255,0.1)",
        textAlign: "center"
      }}
    >
      {/* IMAGE */}
      {book.immagine && (
        <img
          src={book.immagine}
          alt={book.titolo}
          style={{
            width: "120px",
            height: "180px",
            objectFit: "cover",
            borderRadius: "5px",
            marginBottom: "10px"
          }}
        />
      )}

      {/* TITLE - AUTHOR */}
      <Link
        to={`/books/${book.id}`}
        style={{ textDecoration: "none", color: textColor }}
      >
        <strong>{book.titolo}</strong> – {book.autore}
      </Link>

      {/* GENRE */}
      <div style={{ fontSize: "0.9rem", marginTop: "4px" }}>
        {book.genere}
      </div>

      {/* QUANTITY */}
      <div style={{ fontSize: "0.85rem", marginTop: "4px" }}>
        Disponibilità rimasta: {book.quantita}
      </div>

      {/* ACTIONS */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          marginTop: "10px"
        }}
      >
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            cursor: "pointer",
            color: textColor
          }}
        >
          <input
            type="checkbox"
            checked={book.disponibile}
            onChange={() => onToggle(book.id)}
          />
          Disponibile
        </label>

        <button onClick={() => onLoan(book.id)} style={prestitoStyle}>
          Prestito
        </button>

        <button
          onClick={() => onDelete(book.id)}
          style={{
            padding: "4px 8px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#dc3545",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          Elimina
        </button>
      </div>
    </li>
  );
}

export default BookItem;
