import {
  PredictionsProviderService
}
from "./predictionsProvider.service";

async function test() {

  const provider =
    new PredictionsProviderService();

  const prediction =
    await provider.getPredictionByMatchId(
      1
    );

  console.log(
    prediction
  );

}

test();