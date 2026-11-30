import {
  ValueCalculatorService
}
from "./valueCalculator.service";

const service =
  new ValueCalculatorService();

const ev =
  service.calculateEV(
    26.57,
    3.60
  );

console.log(
  "EV:",
  ev,
  "%"
);