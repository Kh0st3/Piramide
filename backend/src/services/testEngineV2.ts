import { BettingEngineV2Service }
from "./bettingEngineV2.service";

async function test() {

  const engine =
    new BettingEngineV2Service();

  const recommendation =
    await engine.generateRecommendation(
      3.60
    );

  console.log(
    recommendation
  );

}

test();