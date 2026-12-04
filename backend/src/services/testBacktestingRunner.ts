import {
  BacktestingRunnerService
}
from "./backtestingRunner.service";

async function test() {

  const runner =

    new BacktestingRunnerService();

  const result =

    await runner.run();

  console.log(
    result
  );

}

test();