import { Request, Response } from 'express';
import { pool } from '../database/db'; // Integracion con la base de datos postgres

export const getUsers = async (
    _req: Request,
    res: Response
) => {

    try {
        
        const result = await pool.query(
            "SELECT * FROM users ORDER BY id"
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Error obteniendo usuarios"
        });
    }
};

export const createUser = async (
    req: Request,
    res: Response
) => {

    try {

        const { username } = req.body;

        const result = await pool.query(
            `
            INSERT INTO users (username)
            VALUES ($1)
            RETURNING *
            `,
            [username]
        );

        res.status(201).json(
            result.rows[0]
        );
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Error creando usuario"
    });

    }
};