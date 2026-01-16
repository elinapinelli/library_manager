import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function BookDetailPage({ books, setBooks, theme }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = books.find((b) => b.id === Number(id));

  if (!book) return (
    <div style={{ padding: "20px" }}>
      <h2>Libro non trovato</h2>
      <Link to="/">← Torna alla lista</Link>
    </div>
  );

  const [formData, setFormData] = useState({ ...book });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setBooks(
      books.map(b => b.id === book.id 
        ? { ...formData, anno: Number(formData.anno), quantita: Number(formData.quantita) } 
        : b
      )
    );
    navigate("/");
  };

  const inputStyle = {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    backgroundColor: theme === "light" ? "#fff" : "#000",
    color: theme === "light" ? "#000" : "#fff",
    flex: "1 1 150px"
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px", color: theme === "light" ? "#000" : "#fff" }}>
        Modifica Libro: {book.titolo}
      </h2>

      <form onSubmit={handleSave} style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        backgroundColor: theme === "light" ? "#fff" : "#111",
        padding: "15px",
        borderRadius: "8px",
        boxShadow: theme === "light" ? "0 2px 5px rgba(0,0,0,0.1)" : "0 2px 5px rgba(255,255,255,0.1)"
      }}>
        <input type="text" name="titolo" value={formData.titolo} onChange={handleChange} placeholder="Titolo" required style={inputStyle} />
        <input type="text" name="autore" value={formData.autore} onChange={handleChange} placeholder="Autore" required style={inputStyle} />
        <input type="text" name="genere" value={formData.genere} onChange={handleChange} placeholder="Genere" required style={inputStyle} />
        <input type="number" name="anno" value={formData.anno} onChange={handleChange} placeholder="Anno" required style={inputStyle} />

        {/* Image URL */}
        <input
          type="text"
          name="immagine"
          value={formData.immagine || ""}
          onChange={handleChange}
          placeholder="URL immagine"
          style={inputStyle}
        />

        {/* Quantità */}
        <input
          type="number"
          name="quantita"
          value={formData.quantita || 1}
          onChange={handleChange}
          placeholder="Quantità"
          min="0"
          style={inputStyle}
          required
        />

        <label style={{ display: "flex", alignItems: "center", gap: "5px", color: theme === "light" ? "#000" : "#fff" }}>
          <input type="checkbox" name="disponibile" checked={formData.disponibile} onChange={handleChange} />
          Disponibile
        </label>

        <button type="submit" style={{
          backgroundColor: "#8e1f2c",
          color: "white",
          padding: "6px 12px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          height: "36px",
          alignSelf: "center"
        }}>
          💾 Salva
        </button>
      </form>

      <Link to="/" style={{ color: "#8e1f2c", textDecoration: "none", marginTop: "15px", display: "inline-block" }}>
        ← Torna alla lista
      </Link>
    </div>
  );
}

export default BookDetailPage;
