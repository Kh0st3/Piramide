import { pool }
from "../database/db";

export class BacktestingService {

  /**
   * Obtiene partidos históricos
   */
  public async getHistoricalMatches() {

    const result =

      await pool.query(
        `
        SELECT *
        FROM historical_matches
        ORDER BY id
        LIMIT 20
        `
      );

    return result.rows;

  }

  /**
   * Determina resultado real
   */
  public determineActualResult(

    homeGoals: number,

    awayGoals: number

  ): string {

    if (
      homeGoals >
      awayGoals
    ) {

      return "HOME";

    }

    if (
      homeGoals <
      awayGoals
    ) {

      return "AWAY";

    }

    return "DRAW";

  }

  /**
   * Determina resultado predicho
   */
  public determinePredictedResult(

    homeWin: number,

    draw: number,

    awayWin: number

  ): string {

    const highest =

      Math.max(

        homeWin,

        draw,

        awayWin

      );

    if (
      highest === homeWin
    ) {

      return "HOME";

    }

    if (
      highest === awayWin
    ) {

      return "AWAY";

    }

    return "DRAW";

  }

  /**
   * Compara predicción contra
   * resultado real
   */
  public comparePrediction(

    predictedResult: string,

    actualResult: string

  ): boolean {

    return (
      predictedResult ===
      actualResult
    );

  }

  /**
   * Calcula Accuracy Global
   */
  public calculateAccuracy(

    totalMatches: number,

    correctPredictions: number

  ): number {

    if (
      totalMatches === 0
    ) {

      return 0;

    }

    return Number(

      (
        (
          correctPredictions
          /
          totalMatches
        ) * 100
      ).toFixed(2)

    );

  }

    /**
   * Cuenta aciertos
   */
  public countCorrectPrediction(

    predictedResult: string,

    actualResult: string,

    currentCorrect: number

  ): number {

    if (
      predictedResult ===
      actualResult
    ) {

      return currentCorrect + 1;

    }

    return currentCorrect;

  }

    public countDraws(

    matches: any[]

  ): number {

    let draws = 0;

    for (
      const match
      of matches
    ) {

      if (
        match.home_goals ===
        match.away_goals
      ) {

        draws++;

      }

    }

    return draws;

  }

  public countHistoricalDraws(
  matches: any[]
): number {

  let draws = 0;

  for (
    const match
    of matches
  ) {

    if (
      match.home_goals ===
      match.away_goals
    ) {

      draws++;

    }

  }

  return draws;

}

}