import { Request, Response } from "express";
import { pool } from "../database/db";

/**
 * Obtener estrategias
 */
export const getStrategyRules = async (
  _req: Request,
  res: Response
) => {

  try {

    const result = await pool.query(`
      SELECT *
      FROM strategy_rules
      ORDER BY id
    `);

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Error obteniendo estrategias"
    });

  }

};

/**
 * Crear estrategia
 */
export const createStrategyRule = async (
  req: Request,
  res: Response
) => {

  try {

    const {
      strategy_name,
      initial_stake,
      target_profit,
      max_cycle_matches,
      min_draw_odds
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO strategy_rules
      (
        strategy_name,
        initial_stake,
        target_profit,
        max_cycle_matches,
        min_draw_odds
      )
      VALUES
      (
        $1,
        $2,
        $3,
        $4,
        $5
      )
      RETURNING *
      `,
      [
        strategy_name,
        initial_stake,
        target_profit,
        max_cycle_matches,
        min_draw_odds
      ]
    );

    res.status(201).json(
      result.rows[0]
    );

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Error creando estrategia"
    });

  }

};