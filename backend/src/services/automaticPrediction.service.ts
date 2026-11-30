import {
  ExpectedGoalsCalculatorService
}
from "./expectedGoalsCalculator.service";

import {
  MatchProbabilityService
}
from "./matchProbability.service";

export class AutomaticPredictionService {

  private xgService =
    new ExpectedGoalsCalculatorService();

  private probabilityService =
    new MatchProbabilityService();

  public async generatePrediction(

    homeTeam: string,

    awayTeam: string

  ) {

    const expectedGoals =

      await this.xgService
        .calculateExpectedGoals(

          homeTeam,

          awayTeam

        );

    const probabilities =

      this.probabilityService
        .calculateMatchProbabilities(

          expectedGoals.homeExpectedGoals,

          expectedGoals.awayExpectedGoals

        );

    return {

      homeTeam,

      awayTeam,

      homeExpectedGoals:
        expectedGoals.homeExpectedGoals,

      awayExpectedGoals:
        expectedGoals.awayExpectedGoals,

      homeWin:
        probabilities.homeWin,

      draw:
        probabilities.draw,

      awayWin:
        probabilities.awayWin

    };

  }

}