const express = require("express");
const cors = require("cors");
const Joi = require("joi");
const knex = require("knex");
const { Model } = require("objection");
const config = require("./knexfile").development;
const Pais = require("./models/Pais");

const app = express();
const db = knex(config);
Model.knex(db);

app.use(cors({ origin: ["http://localhost:8080", "http://127.0.0.1:8080"] }));
app.use(express.json());

const esquemaPais = Joi.object({
  nombre: Joi.string().trim().min(2).max(120).required(),
  codigo: Joi.string().trim().uppercase().length(3).required(),
  capital: Joi.string().trim().min(2).max(120).required(),
  continente: Joi.string().trim().min(2).max(80).required()
});

app.get("/api", (_req, res) => {
  res.json({ mensaje: "API de gestión de países activa" });
});

app.get("/api/salud", async (_req, res) => {
  try {
    await db.raw("SELECT 1");
    res.status(200).json({ backend: "activo", base_datos: "conectada" });
  } catch (_error) {
    res.status(503).json({ backend: "activo", base_datos: "no disponible" });
  }
});

app.get("/api/pais", async (_req, res) => {
  try {
    const paises = await Pais.query().orderBy("nombre");
    res.json(paises);
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ error: "Base de datos no disponible" });
  }
});

app.get("/api/pais/:id", async (req, res) => {
  try {
    const pais = await Pais.query().findById(req.params.id);
    if (!pais) return res.status(404).json({ error: "País no encontrado" });
    res.json(pais);
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ error: "Base de datos no disponible" });
  }
});

app.post("/api/pais", async (req, res) => {
  const { error, value } = esquemaPais.validate(req.body, { abortEarly: false });
  if (error) return res.status(400).json({ error: "Datos inválidos", detalles: error.details.map(d => d.message) });
  try {
    const pais = await Pais.query().insert(value);
    res.status(201).json(pais);
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "El código o nombre ya existe" });
    console.error(err.message);
    res.status(503).json({ error: "No se pudo guardar; revise la conexión con la base de datos" });
  }
});

app.put("/api/pais/:id", async (req, res) => {
  const { error, value } = esquemaPais.validate(req.body, { abortEarly: false });
  if (error) return res.status(400).json({ error: "Datos inválidos", detalles: error.details.map(d => d.message) });
  try {
    const actualizado = await Pais.query().patchAndFetchById(req.params.id, value);
    if (!actualizado) return res.status(404).json({ error: "País no encontrado" });
    res.json(actualizado);
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "El código o nombre ya existe" });
    console.error(err.message);
    res.status(503).json({ error: "Base de datos no disponible" });
  }
});

app.delete("/api/pais/:id", async (req, res) => {
  try {
    const cantidad = await Pais.query().deleteById(req.params.id);
    if (!cantidad) return res.status(404).json({ error: "País no encontrado" });
    res.json({ mensaje: "País eliminado correctamente" });
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ error: "Base de datos no disponible" });
  }
});

async function iniciar() {
  try {
    await db.raw("SELECT 1");
    await db.migrate.latest();
    await db.seed.run();
    const port = Number(process.env.PORT || 3000);
    app.listen(port, "0.0.0.0", () => console.log(`API de países disponible en puerto ${port}`));
  } catch (error) {
    console.error("No fue posible iniciar la API:", error.message);
    process.exit(1);
  }
}

iniciar();
