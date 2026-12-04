import {
  BacktestingService
}
from "./backtesting.service";

async function test() {

  const service =
    new BacktestingService();

  const matches =
    await service.getHistoricalMatches();

  const draws =
    service.countHistoricalDraws(
      matches
    );

  console.log({

    matches:
      matches.length,

    draws,

    drawPercentage:

      (
        (
          draws /
          matches.length
        ) * 100
      ).toFixed(2)

  });

}

test();