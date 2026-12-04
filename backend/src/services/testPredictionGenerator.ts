import {
  PredictionGeneratorService
}
from "./predictionGenerator.service";

async function test() {

  const generator =
    new PredictionGeneratorService();

  const result =

    await generator
      .generatePredictionForTeams(

        999,

        "Miami",

        "New York City"

      );

  console.log(
    result
  );

}

test();
