import {
  BacktestingService
}
from "./backtesting.service";

const service =
  new BacktestingService();

const accuracy =

  service.calculateAccuracy(

    20,

    13

  );

console.log(

  "Accuracy:",

  accuracy,

  "%"

);