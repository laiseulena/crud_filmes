import filmeRepository from "../repository/filme.repository.js";

async function createFilmeService(novoFilme) {
    const filmeSalvo = await filmeRepository.createFilmeRepository(novoFilme);

    if (!filmeSalvo) {
        throw new Error("Erro ao criar novo filme!");
    }

    return filmeSalvo;
}
async function readAllFilmeService() {
    const filmes = await filmeRepository.readAllFilmeRepository();
    
    return filmes;
}

async function updateFilmeService(id, filmeAtualizado) {
    const filmeRetorno = await filmeRepository.
    updateFilmeRepository(id, filmeAtualizado);

    if (!filmeRetorno) {
        throw new Error("Erro ao atualizar filme!");
    }
    return filmeRetorno;
}

async function deleteFilmeService(id) {
    const mensagemRetorno = await filmeRepository.deleteFilmeRepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar filme!");
    }
    return mensagemRetorno;
}

export default {
    createFilmeService,
    readAllFilmeService,
    updateFilmeService,
    deleteFilmeService
}