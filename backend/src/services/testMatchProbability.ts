import {
  MatchProbabilityService
}
from "./matchProbability.service";

const service =
  new MatchProbabilityService();

const drawProbability =
  service.calculateDrawProbability(

    1.50,

    1.20

  );

console.log(

  "Probabilidad empate:",

  drawProbability,

  "%"

);