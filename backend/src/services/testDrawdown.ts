import {
  DrawdownCalculatorService
}
from "./drawdownCalculator.service";

const service =
  new DrawdownCalculatorService();

const drawdown =

  service.calculate(

    100000,

    70000

  );

console.log({

    drawdown

});