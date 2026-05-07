const express = require("express")

const app = express()
const puerto = 3228

app.use(express.text())

app.get("/inicio", (req, res) => {
  res.send("Una gran bienvenida a todos los maciceños. Este es un servidor Express para comunicación digital para la siembra responsable del agua.")
})
app.get("/", (req, res) => {
  res.send("cada uno de nosotros somos responsables del agua.")
})
app.get("/", (req, res) => {
  res.send("Apoyemos los proyectos que sirven para todo nuestro territorio nacional.")
})

app.get("/mision a cumplir", (req, res) => {
  res.send("Campaña: comunicación clara, convivencia digital y participación ciudadana.")
})

app.get("/avisos", (req, res) => {
  res.send("Avisos comunitarios: verificar información, cuidar el lenguaje y evitar rumores.")
})

app.post("/propuestas", (req, res) => {
  const propuesta = req.body

  console.log("Propuesta recibida:")
  console.log(propuesta)

  res.send("Propuesta recibida por la plataforma comunitaria: " + propuesta)
})

app.use((req, res) => {
  res.status(404).send("Ruta no encontrada. Revisa la dirección solicitada.")
})

app.listen(puerto, () => {
  console.log("Servidor Express funcionando en http://localhost:" + puerto)
  console.log("Rutas disponibles:")
  console.log("GET  /")
  console.log("GET  /campania")
  console.log("GET  /avisos")
  console.log("POST /propuestas")
})
