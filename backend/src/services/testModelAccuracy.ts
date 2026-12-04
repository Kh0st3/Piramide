import {
  ModelAccuracyService
}
from "./modelAccuracy.service";

const service =
  new ModelAccuracyService();

const result =

  service.calculate(

    20,

    11

  );

console.log(
  result
);