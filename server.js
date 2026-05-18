const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const app = express();

app.use(cors());
app.use(express.json());


// GET tareas
app.get("/tareas", async (req, res) => {
    const tareas = await prisma.tarea.findMany();
    res.json(tareas);
});


// POST tarea
app.post("/tareas", async (req, res) => {
    const { tarea } = req.body;

    const nueva = await prisma.tarea.create({
        data: { tarea }
    });

    res.json(nueva);
});


// DELETE tarea
app.delete("/tareas/:id", async (req, res) => {
    const { id } = req.params;

    await prisma.tarea.delete({
        where: { id: Number(id) }
    });

    res.json({ mensaje: "eliminado" });
});


// UPDATE tarea
app.put("/tareas/:id", async (req, res) => {
    const { id } = req.params;
    const { tarea } = req.body;

    const updated = await prisma.tarea.update({
        where: { id: Number(id) },
        data: { tarea }
    });

    res.json(updated);
});


app.listen(3000, () => {
    console.log("Servidor activo en puerto 3000");
});