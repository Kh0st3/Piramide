import {
  BacktestingService
}
from "./backtesting.service";

const service =
  new BacktestingService();

let correct = 0;

correct = service.countCorrectPrediction(

  "HOME",

  "HOME",

  correct

);

correct = service.countCorrectPrediction(

  "DRAW",

  "HOME",

  correct

);

console.log(

  "Correctos:",

  correct

);