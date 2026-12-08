import filmeService from "../service/filme.service.js";

async function createFilmeController(request, response) {
    const novoFilme = request.body;

    try {
        const filmeSalvo = await filmeService.createFilmeService(novoFilme);

        response.status(201).send(filmeSalvo);
    } catch(error) {
        response.status(400).send(error.message);
    }
}
async function readAllFilmeController(request, response) {
    try {
        const filmes = await filmeService.readAllFilmeService();
        response.status(200).send({filmes});
    } catch (error) {
        response.status(404).send(error.message);
    }
}

async function updateFilmeController(request, response) {
    const { id } = request.params;
    const filmeAtualizado = request.body;

    try {
        const filmeRetorno = await filmeService.
        updateFilmeService(id, filmeAtualizado);

        response.status(200).send(filmeRetorno);

    } catch (error) {
        response.status(400).send(error.message);
    }
}

async function deleteFilmeController(request, response) {
    const { id } = request.params;

    try {
        const mensagemRetorno = await filmeService.deleteFilmeService(id);
        response.status(200).send(mensagemRetorno);
    } catch (error) {
        response.status(400).send(error.message);
    }
}

export default {
    createFilmeController,
    readAllFilmeController,
    updateFilmeController,
    deleteFilmeController
}