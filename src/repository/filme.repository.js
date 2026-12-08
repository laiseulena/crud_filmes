import db from "../config/database.js";

db.run(`
    CREATE TABLE IF NOT EXISTS filme(
        id_filme INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo  TEXT  NOT NULL,
        diretor TEXT NOT NULL,
        genero  TEXT  NOT NULL,
        produtora TEXT NOT NULL
    )
`);

function createFilmeRepository(novoFilme) {
    return new Promise((resolve, reject) => {
        const {
            titulo,
            diretor,
            genero,
            produtora
        } = novoFilme;

        db.run(
            `INSERT INTO filme(titulo, diretor, genero, produtora)
            VALUES(?,?,?,?)`,
            [titulo, diretor, genero, produtora],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(novoFilme);
                }
            }
        )
    });
}
function readAllFilmeRepository() {
    return new Promise((resolve, reject)=> {
        db.all(
            'SELECT * FROM filme',
            [],
            (error, rows) => {
                if (error) {
                    reject(error);
                }
                else {
                    resolve(rows);
                }
            }
        );
    })
}
function updateFilmeRepository(id, filmeAtualizado) {
    return new Promise((resolve, reject) => {
        const {
            titulo,
            diretor,
            genero,
            produtora
        } = filmeAtualizado;

        db.run(
           `UPDATE filme
            SET titulo  = ?, 
                diretor = ?, 
                genero  = ?,
                produtora = ?
             WHERE id_filme = ?`,
                [titulo, diretor, genero, produtora, id],
                error => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(filmeAtualizado);
                    }}
        );
    });
}
function deleteFilmeRepository(id) {
    return new Promise((resolve, reject) => { 
        db.run(
            'DELETE FROM filme WHERE id_filme = ?',
            [id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        message: `Filme ${id} deletado com sucesso!`
                    });
                }
            }
        );
    });
}
export default {
    createFilmeRepository,
    readAllFilmeRepository,
    updateFilmeRepository,
    deleteFilmeRepository
}