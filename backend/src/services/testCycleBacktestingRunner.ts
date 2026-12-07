import {
  CycleBacktestingRunnerService
}
from "./cycleBacktestingRunner.service";

async function test() {

  const runner =

    new CycleBacktestingRunnerService();

  const result =

    await runner.run();

  console.log(
    result
  );

}

test();