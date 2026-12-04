import {
  BacktestingService
}
from "./backtesting.service";

export class DrawAccuracyRunnerService {

  private backtesting =
    new BacktestingService();

  public calculate(

    totalRealDraws: number,

    correctlyPredictedDraws: number

  ) {

    if (
      totalRealDraws === 0
    ) {

      return 0;

    }

    return Number(

      (
        (
          correctlyPredictedDraws
          /
          totalRealDraws
        ) * 100
      ).toFixed(2)

    );

  }

}
