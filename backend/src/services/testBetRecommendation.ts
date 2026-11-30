import {
  BetRecommendationService
}
from "./betRecommendation.service";

async function test() {

  const service =
    new BetRecommendationService();

  const result =
    await service.generate(
      1
    );

  console.log(
    result
  );

}

test();