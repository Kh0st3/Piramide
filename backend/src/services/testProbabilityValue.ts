import {
  ProbabilityValueService
}
from "./probabilityValue.service";

const service =
  new ProbabilityValueService();

const hasValue =
  service.hasValue(
    26.57,
    3.60
  );

console.log(
  "¿Existe valor?",
  hasValue
);