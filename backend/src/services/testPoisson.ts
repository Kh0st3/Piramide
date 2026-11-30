import {
  PoissonEngineService
}
from "./poissonEngine.service";

const poisson =
  new PoissonEngineService();

const probability =
  poisson.poisson(
    1.2,
    1
  );

console.log(
  "Probabilidad:",
  probability
);