import {
  RecommendationEngineV2Service
}
from "./recommendationEngineV2.service";

async function test() {

  const engine =
    new RecommendationEngineV2Service();

  const result =
    await engine.analyzeMatch(
      1
    );

  console.log(result);

}

test();