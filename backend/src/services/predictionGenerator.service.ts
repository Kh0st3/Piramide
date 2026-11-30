import { pool }
from "../database/db";

import {
  ExpectedGoalsCalculatorService
}
from "./expectedGoalsCalculator.service";

import {
  MatchProbabilityService
}
from "./matchProbability.service";

export class PredictionGeneratorService {

  private expectedGoals =
    new ExpectedGoalsCalculatorService();

  private probabilityService =
    new MatchProbabilityService();

  public async generatePredictionForTeams(

    matchId: number,

    homeTeam: string,

    awayTeam: string

  ) {

    const xg =

      await this.expectedGoals
        .calculateExpectedGoals(

          homeTeam,

          awayTeam

        );

    const probabilities =

      this.probabilityService
        .calculateMatchProbabilities(

          xg.homeExpectedGoals,

          xg.awayExpectedGoals

        );

    const prediction =

      await pool.query(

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
          matchId,

          probabilities.homeWin,

          probabilities.draw,

          probabilities.awayWin
        ]

      );

    return {

      expectedGoals: xg,

      probabilities,

      prediction:
        prediction.rows[0]

    };

  }

}