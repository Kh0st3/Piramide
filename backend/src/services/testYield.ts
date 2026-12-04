import {
  YieldCalculatorService
}
from "./yieldCalculator.service";

const service =
  new YieldCalculatorService();

const result =

  service.calculate(

    5000,

    100000

  );

console.log({

  yield: result

});