import {
  RecommendationEngineService
}
from "./recommendationEngine.service";

const engine =
  new RecommendationEngineService();

const recommendation =
  engine.shouldBetDraw(

    3.60,

    26.57,

    3.20

  );

console.log(
  "¿Apostar empate?",
  recommendation
);