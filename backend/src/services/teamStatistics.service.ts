import { pool }
from "../database/db";

export class TeamStatisticsService {

  /**
   * Estadísticas del equipo
   */
  public async getTeamStatistics(
    teamName: string
  ) {

    const result =
      await pool.query(

        `
        SELECT

            COUNT(*) AS matches_played,

            ROUND(
              AVG(
                CASE
                  WHEN home_team = $1
                  THEN home_goals

                  ELSE away_goals
                END
              )::numeric,
              2
            ) AS goals_scored,

            ROUND(
              AVG(
                CASE
                  WHEN home_team = $1
                  THEN away_goals

                  ELSE home_goals
                END
              )::numeric,
              2
            ) AS goals_conceded,

            SUM(
              CASE
                WHEN home_goals = away_goals
                THEN 1
                ELSE 0
              END
            ) AS draws,

            ROUND(
              (
                SUM(
                  CASE
                    WHEN home_goals = away_goals
                    THEN 1
                    ELSE 0
                  END
                )::numeric
                /
                COUNT(*)
              ) * 100,
              2
            ) AS draw_percentage,

            ROUND(
              AVG(
                CASE
                  WHEN home_team = $1
                  THEN home_goals
                  ELSE NULL
                END
              )::numeric,
              2
            ) AS home_scoring_average,

            ROUND(
              AVG(
                CASE
                  WHEN away_team = $1
                  THEN away_goals
                  ELSE NULL
                END
              )::numeric,
              2
            ) AS away_scoring_average

        FROM historical_matches

        WHERE

            home_team = $1

            OR

            away_team = $1
        `,

        [teamName]

      );

    return result.rows[0];

  }

  /**
   * Promedios generales de la liga
   */
  public async getLeagueAverages() {

    const result =
      await pool.query(

        `
        SELECT

          ROUND(
            AVG(home_goals)::numeric,
            2
          ) AS avg_home_goals,

          ROUND(
            AVG(away_goals)::numeric,
            2
          ) AS avg_away_goals

        FROM historical_matches
        `
      );

    return result.rows[0];

  }

}