import { pool } from "../database/db";

export class CycleProviderService {

  public async getActiveCycle() {

    const result =
      await pool.query(`
        SELECT *
        FROM betting_cycles
        WHERE status = 'ACTIVE'
        ORDER BY id DESC
        LIMIT 1
      `);

    return result.rows[0];
  }

}