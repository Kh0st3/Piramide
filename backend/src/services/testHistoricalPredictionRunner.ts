import {
  HistoricalPredictionRunnerService
}
from "./historicalPredictionRunner.service";

async function test() {

  const runner =

    new HistoricalPredictionRunnerService();

  const result =

    await runner.run();

  console.log(result);

}

test();