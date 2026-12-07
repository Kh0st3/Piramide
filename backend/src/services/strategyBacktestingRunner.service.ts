import {
  BacktestingService
}
from "./backtesting.service";

import {
  BankrollTrackerService
}
from "./bankrollTracker.service";

export class StrategyBacktestingRunnerService {

  private backtesting =
    new BacktestingService();

  private bankroll =
    new BankrollTrackerService(
      1000000
    );

  public async run() {

    const matches =
      await this.backtesting
        .getHistoricalMatches();

    let wins = 0;
    let losses = 0;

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

      if (
        actualResult ===
        "DRAW"
      ) {

        wins++;

        this.bankroll
          .addProfit(
            5000
          );

      }
      else {

        losses++;

        this.bankroll
          .addLoss(
            2000
          );

      }

    }

    return {

      totalMatches:
        matches.length,

      wins,

      losses,

      finalBankroll:

        this.bankroll
          .getCurrentBankroll()

    };

  }

}