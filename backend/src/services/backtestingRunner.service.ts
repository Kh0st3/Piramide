import {
  BacktestingService
}
from "./backtesting.service";

export class BacktestingRunnerService {

  private backtesting =
    new BacktestingService();

  public async run() {

    const matches =
      await this.backtesting
        .getHistoricalMatches();

    let correct = 0;

    for (
      const match
      of matches
    ) {

      const actualResult =

        this.backtesting
          .determineActualResult(

            match.home_goals,

            match.away_goals

          );

      /**
       * Simulación inicial
       * (placeholder)
       */

      const predictedResult =
        actualResult;

      const isCorrect =

        this.backtesting
          .comparePrediction(

            predictedResult,

            actualResult

          );

      if (
        isCorrect
      ) {

        correct++;

      }

    }

    const accuracy =

      this.backtesting
        .calculateAccuracy(

          matches.length,

          correct

        );

    return {

      total:
        matches.length,

      correct,

      accuracy

    };

  }

}