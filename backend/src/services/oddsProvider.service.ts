import { pool } from "../database/db";

export class OddsProviderService {

    public async getOddsByMatchId(
        matchId: number
    ) {

        const result = await pool.query(
            `
            SELECT *
            FROM odds
            WHERE match_id = $1
            LIMIT 1
            `,
            [matchId]
        );
    
        return result.rows[0]

    }
}