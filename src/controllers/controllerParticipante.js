import { request, response } from "express"
import { Participante } from "../models/participante.js";
import pkg from "mssql";
const { rows } = pkg;

const allParticipantes = async () => {
    const [rows] = await Participante.getAll();
    return rows
}

const getAllParticipantes = async (request, response) => {
    try {
        const rows = await allParticipantes();

        response.status(200).json({ success: true, data: rows });
    }
    catch (err) {
        console.error("Error: ", err);
        response.status(500)
            .json({ success: false, data: "Error al obtener datos" });
    };
}

const getByQuery = async (request, response) => {
    const { q } = request.query;

    try {
        if (q) {
            const [rows] = await Participante.search(q);
            return response.status(200).json({ success: true, data: rows });
        }

        const [rows] = await Participante.getAll();
        response.status(200).json({ success: true, data: rows });

    } catch (err) {
        console.error('Error: ', err);
        response.status(500).json({ success: false, msg: 'Error al buscar participantes' });
    }
};


const getParticipanteById = async (request, response) => {
    const participanteId = request.params.id;
    if (!participanteId) {
        return response.status(400)
            .json({ success: false, data: "No se encontró participante" });
    }

    try {
        const [rows] = await Participante.getById(participanteId);
        response.status(200).json({ success: true, data: rows });
    } catch (error) {
        console.error('Error: ', error);
        response.status(500).json({ success: false, msg: 'Error al buscar participantes' });
    }
};

const crearParticipante = async (request, response) => {
    const { nombre, apellido, email, twitterUrl, ocupacion, avatar } = request.body;
    if (!nombre || !apellido || !email || !twitterUrl || !ocupacion || !avatar) {
        return response
            .status(400)
            .json({ success: false, data: "Todos los campos son requeridos" });
    }
    try {
        const newParticipante = { nombre, apellido, email, twitterUrl, ocupacion, avatar };
        const result = await Participante.insertParticipante(newParticipante);
        response.status(201).json({ success: true, data: { id: result.insertId, ...newParticipante } });
    } catch (error) {
        console.error("Error: ", error);


        if (error.code === 'ER_DUP_ENTRY' && error.message.includes('participante.email')) {
            return response.status(409).json({
                success: false,
                data: "El correo electrónico ya está registrado."
            });
        }


        response.status(500).json({ success: false, data: "Algo ha salido mal" });
    }
};

export default {
    getByQuery,
    crearParticipante,
    getParticipanteById
}