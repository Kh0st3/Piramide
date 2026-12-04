import {
  RoiCalculatorService
}
from "./roiCalculator.service";

const service =
  new RoiCalculatorService();

const roi =

  service.calculate(

    5000,

    20000

  );

console.log({

  roi

});