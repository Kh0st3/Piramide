import { Request, Response } from "express";
import { pool } from "../database/db";

/**
 * Obtener predicciones
 */
export const getPredictions = async (
  _req: Request,
  res: Response
) => {

  try {

    const result = await pool.query(`
      SELECT *
      FROM predictions
      ORDER BY id
    `);

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Error obteniendo predictions"
    });

  }

};

/**
 * Crear predicción
 */
export const createPrediction = async (
  req: Request,
  res: Response
) => {

  try {

    const {
      match_id,
      home_probability,
      draw_probability,
      away_probability
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO predictions
      (
        match_id,
        home_probability,
        draw_probability,
        away_probability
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
        home_probability,
        draw_probability,
        away_probability
      ]
    );

    res.status(201).json(
      result.rows[0]
    );

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Error creando prediction"
    });

  }

};