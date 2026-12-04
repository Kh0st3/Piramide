import {
  DrawAccuracyRunnerService
}
from "./drawAccuracyRunner.service";

const service =
  new DrawAccuracyRunnerService();

const drawAccuracy =

  service.calculate(

    5,

    2

  );

console.log({

  drawAccuracy

});