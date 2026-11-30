import { Request, Response } from "express";
import { pool } from "../database/db"; // Integracion con la base de datos postgres

export const getMatches = async (
    _req: Request,
    res: Response
) => {
    try {
        
        const result = await pool.query(
            "SELECT * FROM matches ORDER BY id"
        );

        res.json(result.rows);
    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error obteniendo partidos"
        });

    }
};

export const createMatch = async (
    req: Request,
    res: Response
) => {

    try {
        
        const {
            league,
            home_team,
            away_team,
            match_date
        } = req.body;

        const result = await pool.query(
            `
            INSERT INTO matches
            (
                league,
                home_team,
                away_team,
                match_date
            )
            VALUES 
            (
                $1, 
                $2, 
                $3, 
                $4
            )
            RETURNING *
            `,
            [
                league,
                home_team,
                away_team,
                match_date
            ]
        );

        res.status(201).json(
            result.rows[0]
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error creando partido"
        })
    }
};