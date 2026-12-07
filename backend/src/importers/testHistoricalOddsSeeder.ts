import { pool }
from "../database/db";

import {
  HistoricalOddsSeeder
}
from "./historicalOddsSeeder";

async function test() {

  const database =

    await pool.query(
      `
      SELECT current_database()
      `
    );

  console.log(
    "Database:",
    database.rows[0]
  );

  const count =

    await pool.query(
      `
      SELECT COUNT(*)
      FROM historical_odds
      `
    );

  console.log(
    "historical_odds:",
    count.rows[0]
  );

  const seeder =
    new HistoricalOddsSeeder();

  const inserted =
    await seeder.seed();

  console.log({

    inserted

  });

}

test();