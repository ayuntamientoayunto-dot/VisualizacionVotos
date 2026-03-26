const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// 🔥 Puerto compatible con Render
const PORT = process.env.PORT || 4000;

// 🔥 Ruta segura del JSON
const DATA_FILE = path.join(__dirname, "data.json");

// 🔵 Ruta de prueba
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// Obtener todas las candidatas
app.get("/candidatas", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data.candidatas);
});

// Registrar voto (⚠️ no recomendado en producción con Render)
app.post("/votar/:id", (req, res) => {
  const candidataId = parseInt(req.params.id);

  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  const candidata = data.candidatas.find(c => c.id === candidataId);

  if (!candidata) {
    return res.status(404).json({ message: "Candidata no encontrada" });
  }

  candidata.votos += 1;
  data.ultimaActualizacion = new Date().toISOString();

  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

  res.json({ message: "Voto registrado", candidata });
});

// Ver resultados
app.get("/resultados", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});