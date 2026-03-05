const express = require("express");
const cors = require("cors");

const db = require("./config/db");

const productsRoutes = require("./routes/productsRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", productsRoutes);

app.get("/", (req, res) => {
    res.send("Microservicio de Productos funcionando");
});

const PORT = 3002;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});