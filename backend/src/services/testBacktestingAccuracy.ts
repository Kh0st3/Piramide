import {
  BacktestingAccuracyRunnerService
}
from "./backtestingAccuracyRunner.service";

async function test() {

  const runner =

    new BacktestingAccuracyRunnerService();

  const result =

    await runner.run();

  console.log(
    result
  );

}

test();