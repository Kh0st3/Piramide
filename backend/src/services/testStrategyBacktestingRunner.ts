import {
  StrategyBacktestingRunnerService
}
from "./strategyBacktestingRunner.service";

async function test() {

  const runner =

    new StrategyBacktestingRunnerService();

  const result =

    await runner.run();

  console.log(
    result
  );

}

test();