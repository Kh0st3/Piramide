import {
  BacktestingService
}
from "./backtesting.service";

export class ModelAccuracyService {

  private backtesting =
    new BacktestingService();

  public calculate(

    totalMatches: number,

    correctPredictions: number

  ) {

    const accuracy =

      this.backtesting
        .calculateAccuracy(

          totalMatches,

          correctPredictions

        );

    return {

      totalMatches,

      correctPredictions,

      incorrectPredictions:
        totalMatches -
        correctPredictions,

      accuracy

    };

  }

}
