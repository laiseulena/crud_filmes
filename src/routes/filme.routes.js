import filmeController from "../controller/filme.controller.js";
import {Router} from "express";

const filmeRouter = Router();

filmeRouter.post("/filmes", filmeController.createFilmeController);

filmeRouter.get("/filmes", filmeController.readAllFilmeController);

filmeRouter.put("/filmes/:id", filmeController.updateFilmeController);

filmeRouter.delete("/filmes/:id", filmeController.deleteFilmeController);

export default filmeRouter;