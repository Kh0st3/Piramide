import {
  BacktestingService
}
from "./backtesting.service";

import {
  ExpectedGoalsCalculatorService
}
from "./expectedGoalsCalculator.service";

import {
  MatchProbabilityService
}
from "./matchProbability.service";

export class HistoricalPredictionRunnerService {

  private backtesting =
    new BacktestingService();

  private xgService =
    new ExpectedGoalsCalculatorService();

  private probabilityService =
    new MatchProbabilityService();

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

      const expectedGoals =

        await this.xgService
          .calculateExpectedGoals(

            match.home_team,

            match.away_team

          );

      const probabilities =

        this.probabilityService
          .calculateMatchProbabilities(

            expectedGoals.homeExpectedGoals,

            expectedGoals.awayExpectedGoals

          );

      const predictedResult =

        this.backtesting
          .determinePredictedResult(

            probabilities.homeWin,

            probabilities.draw,

            probabilities.awayWin

          );

      correct =

        this.backtesting
          .countCorrectPrediction(

            predictedResult,

            actualResult,

            correct

          );

    }

    return {

      total:
        matches.length,

      correct,

      accuracy:

        this.backtesting
          .calculateAccuracy(

            matches.length,

            correct

          )

    };

  }

}