import React from "react";

function BookForm({ onAddBook, theme }) {
  const [formData, setFormData] = React.useState({
    titolo: "",
    autore: "",
    genere: "",
    anno: "",
    disponibile: true,
    immagine: "",
    quantita: 1 // νέο πεδίο για την ποσότητα
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddBook({
      ...formData,
      id: Date.now(),
      anno: Number(formData.anno),
      quantita: Number(formData.quantita),
      inPrestito: false,
      dataRestituzione: null
    });
    setFormData({
      titolo: "",
      autore: "",
      genere: "",
      anno: "",
      disponibile: true,
      immagine: "",
      quantita: 1
    });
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
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        backgroundColor: theme === "light" ? "#fff" : "#111",
        padding: "15px",
        borderRadius: "8px",
        boxShadow: theme === "light" ? "0 2px 5px rgba(0,0,0,0.1)" : "0 2px 5px rgba(255,255,255,0.1)",
        marginBottom: "20px",
        alignItems: "center"
      }}
    >
      <input type="text" name="titolo" placeholder="Titolo" value={formData.titolo} onChange={handleChange} required style={inputStyle} />
      <input type="text" name="autore" placeholder="Autore" value={formData.autore} onChange={handleChange} required style={inputStyle} />
      <input type="text" name="genere" placeholder="Genere" value={formData.genere} onChange={handleChange} required style={inputStyle} />
      <input type="number" name="anno" placeholder="Anno" value={formData.anno} onChange={handleChange} required style={{ ...inputStyle, flex: "1 1 80px" }} />
      <input type="text" name="immagine" placeholder="URL immagine" value={formData.immagine} onChange={handleChange} style={inputStyle} />
      <input type="number" name="quantita" placeholder="Quantità" value={formData.quantita} onChange={handleChange} min="0" style={{ ...inputStyle, flex: "1 1 80px" }} />

      <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <input type="checkbox" name="disponibile" checked={formData.disponibile} onChange={handleChange} />
        <label style={{ color: theme === "light" ? "#000" : "#fff" }}>Disponibile</label>
      </div>

      <button type="submit" style={{ backgroundColor: "#8e1f2c", color: "white", padding: "6px 12px", border: "none", borderRadius: "5px", cursor: "pointer", height: "36px" }}>
        ➕ Aggiungi
      </button>
    </form>
  );
}

export default BookForm;
