import { pool } from "../database/db";

export class StrategyProviderService {

  public async getActiveStrategy() {

    const result =
      await pool.query(`
        SELECT *
        FROM strategy_rules
        WHERE active = true
        LIMIT 1
      `);

    return result.rows[0];

  }

}
