import { Request, Response } from "express";
import { pool } from "../database/db"; // Integracion con la base de datos postgres

/**
 * Obtener todas las cuotas de la base de datos
 */

export const getOdds = async (
    _req: Request, 
    res: Response
) => {
    
    try {
        const result = await pool.query(`
            SELECT * FROM odds ORDER BY id`
        );

        res.json(result.rows);
    
    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error obteniendo odds (Cuotas)"
        });
    }
};

/**
 * Crear cuotas
 */

export const createOdds = async (
    req: Request,
    res: Response
) => {

    try {
        const {
            match_id,
            home_odds,
            draw_odds,
            away_odds

        } = req.body;

        const result = await pool.query(
            `
            INSERT INTO odds
            (
                match_id,
                home_odds,
                draw_odds,
                away_odds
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
                    match_id,
                    home_odds,
                    draw_odds,
                    away_odds
                ]
        );

        res.status(201).json(
            result.rows[0]
        );
    } catch (error) {

        console.error(error);
        res.status(500).json({
            error: "Error creando odds (Cuotas)"
        });
    }
};