import {
  BacktestingService
}
from "./backtesting.service";

async function test() {

  const service =
    new BacktestingService();

  const matches =
    await service.getHistoricalMatches();

  const firstMatch =
    matches[0];

  const actualResult =

    service.determineActualResult(

      firstMatch.home_goals,

      firstMatch.away_goals

    );

  const predictedResult =

    service.determinePredictedResult(

      44.15,

      25.48,

      30.37

    );

  const predictionCorrect =

    service.comparePrediction(

      predictedResult,

      actualResult

    );

  console.log({

    actualResult,

    predictedResult,

    predictionCorrect

  });

}

test();