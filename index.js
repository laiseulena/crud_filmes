import express from "express";
import filmeRouter from "./src/routes/filme.routes.js";

const app = express();
app.use(express.json());
app.use(filmeRouter);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000...");
});