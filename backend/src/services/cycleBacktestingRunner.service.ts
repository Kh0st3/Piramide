import {
  BacktestingService
}
from "./backtesting.service";

import {
  StakeCalculatorService
}
from "./stakeCalculator.service";

export class CycleBacktestingRunnerService {

  private backtesting =
    new BacktestingService();

  private stakeCalculator =
    new StakeCalculatorService();

  public async run() {

    const matches =
      await this.backtesting
        .getHistoricalMatches();

    let cycleNumber = 1;

    let currentMatchInCycle = 1;

    let accumulatedLoss = 0;

    let bankroll = 1000000;

    const targetProfit = 5000;

    const initialStake = 20000;

    const drawOdds = 3.60;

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

      const stake =

        this.stakeCalculator
          .calculateStake(

            currentMatchInCycle,

            initialStake,

            accumulatedLoss,

            targetProfit,

            drawOdds

          );

      if (
        actualResult ===
        "DRAW"
      ) {

        const profit =

          stake *
          (
            drawOdds - 1
          );

        bankroll += profit;

        /**
         * Reinicio
         */

        accumulatedLoss = 0;

        currentMatchInCycle = 1;

        cycleNumber++;

      }
      else {

        bankroll -= stake;

        accumulatedLoss += stake;

        currentMatchInCycle++;

      }

      if (
        currentMatchInCycle > 20
      ) {

        accumulatedLoss = 0;

        currentMatchInCycle = 1;

        cycleNumber++;

      }

    }

    return {

      bankroll,

      cycleNumber

    };

  }

}