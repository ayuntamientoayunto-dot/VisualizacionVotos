const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const PORT = 4000;
const DATA_FILE = "./data.json";

// Obtener todas los candidatas
app.get("/candidatas", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data.candidatas);
});

// Registrar voto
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

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});