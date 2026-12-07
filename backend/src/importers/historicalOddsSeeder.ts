import { pool }
from "../database/db";

export class HistoricalOddsSeeder {

  public async seed() {

    const matches =
      await pool.query(
        `
        SELECT id
        FROM historical_matches
        ORDER BY id
        `
      );

    console.log(
      "Matches encontrados:",
      matches.rows.length
    );

    let inserted = 0;

    for (const match of matches.rows) {

      const drawOdds = Number(
        (
          3.20 +
          Math.random() * 1.30
        ).toFixed(2)
      );

      const homeOdds = Number(
        (
          1.70 +
          Math.random() * 1.10
        ).toFixed(2)
      );

      const awayOdds = Number(
        (
          2.00 +
          Math.random() * 3.50
        ).toFixed(2)
      );

      const insertResult =
        await pool.query(
          `
          INSERT INTO historical_odds
          (
            historical_match_id,
            sportsbook,
            home_odds,
            draw_odds,
            away_odds,
            captured_at
          )
          VALUES
          (
            $1,
            $2,
            $3,
            $4,
            $5,
            '2025-01-01 00:00:00'
          )

          ON CONFLICT
          (
            historical_match_id,
            sportsbook
          )

          DO NOTHING
          `,
          [
            match.id,
            'SIMULATED',
            homeOdds,
            drawOdds,
            awayOdds
          ]
        );

      if (
        insertResult.rowCount === 1
      ) {

        inserted++;

      }

    }

    console.log(
      "Insertados:",
      inserted
    );

    return inserted;

  }

}