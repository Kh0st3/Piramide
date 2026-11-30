import { pool }
from "../database/db";

export class PredictionsProviderService {

  public async getPredictionByMatchId(
    matchId: number
  ) {

    const result =
      await pool.query(
        `
        SELECT *
        FROM predictions
        WHERE match_id = $1
        LIMIT 1
        `,
        [matchId]
      );

    return result.rows[0];

  }

}
