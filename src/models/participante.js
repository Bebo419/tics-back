import db from "../db/database.js";

class Participante {
    static async getAll() {
        return await db.execute("SELECT * FROM participante;")
    }

    static async search(q) {
        const query = `
        SELECT * FROM participante
        WHERE 
            nombre LIKE ? OR
            apellidos LIKE ? OR
            email LIKE ? OR
            twitterUrl LIKE ? OR
            ocupacion LIKE ?
    `;
        const searchTerm = `%${q}%`;
        return await db.execute(query, [searchTerm, searchTerm, searchTerm, searchTerm, searchTerm]);
    }


    static async getById(id) {
        return await db.execute("SELECT * FROM participante WHERE participanteId = ? ",
            [id]
        )
    }

    static async insertParticipante(participante) {
        return await db.execute("INSERT INTO participante (nombre, apellidos, email, twitterUrl, ocupacion, avatar)VALUES(?,?,?,?,?,?)",
            [participante.nombre, participante.apellido, participante.email, participante.twitterUrl, participante.ocupacion, participante.avatar]
        );
    }
}

export { Participante };  